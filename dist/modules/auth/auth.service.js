"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const domain_exception_1 = require("../../common/exceptions/domain.exception");
const user_repository_1 = require("../../DB/repository/user.repository");
const hash_security_1 = require("../../common/utils/security/hash.security");
const config_1 = require("../../config/config");
const encryption_security_1 = require("../../common/utils/security/encryption.security");
const send_email_1 = require("../../common/utils/email/send.email");
const templete_email_1 = require("../../common/utils/email/templete.email");
const redis_service_1 = require("../../common/services/redis.service");
const email_enum_1 = require("../../common/enums/email.enum");
const event_email_1 = require("../../common/utils/email/event.email");
const otp_1 = require("../../common/utils/otp");
const user_enum_1 = require("../../common/enums/user.enum");
const token_service_1 = require("../../common/services/token.service");
const notification_service_js_1 = require("../../common/services/notification.service.js");
class AuthenticationService {
    userModel;
    redis;
    token;
    notification;
    constructor() {
        this.userModel = new user_repository_1.UserRepository();
        this.token = new token_service_1.TokenService();
        this.redis = redis_service_1.redisService;
        this.notification = notification_service_js_1.notificationService;
    }
    async Login({ email, password, FCM }) {
        const user = await this.userModel.findOne({ filter: { email, provider: user_enum_1.ProviderEnum.SYSTEM, confirmEmail: { $exists: true } } });
        if (!user) {
            throw new domain_exception_1.NotFoundException(`user not found `);
        }
        const match = await (0, hash_security_1.compareHash)({ plainText: password, cipherText: user.password });
        if (!match) {
            throw new domain_exception_1.NotFoundException(`user not found `);
        }
        if (FCM) {
            await this.redis.addFCM(user._id, FCM);
            const tokens = await this.redis.getFCMs(user._id);
            if (tokens?.length) {
                await this.notification.sendNotifications({ tokens, data: { title: 'login', body: `new login at ${new Date()}` } });
            }
        }
        return await this.token.createLoginCredentials(user);
    }
    async sendEmailOtp({ email, subject, title }) {
        const isblocked = await this.redis.ttl(this.redis.blockOtpKey({ email, subject }));
        if (isblocked > 0) {
            throw new domain_exception_1.BadRequestException(`sorry we can not request new otp while you are blocked please try again afte  ${isblocked}`);
        }
        const remainingOtpTTl = await this.redis.ttl(this.redis.otpKey({ email, subject }));
        if (remainingOtpTTl > 0) {
            throw new domain_exception_1.BadRequestException(`sorry we can not request new otp until frist one get exp please try again after ${remainingOtpTTl}`);
        }
        const maxtry = parseInt(await this.redis.get(this.redis.maxTryOtpKey({ email, subject })) ?? '0') || 0;
        if (maxtry >= 3) {
            await this.redis.set({
                key: this.redis.blockOtpKey({ email, subject }),
                value: 1,
                ttl: 7 * 60
            });
            throw new domain_exception_1.BadRequestException(`sorry we can not request new otp while you have reatched the limit `);
        }
        const code = (0, otp_1.createOtp)();
        await this.redis.set({
            key: this.redis.otpKey({ email, subject }),
            value: await (0, hash_security_1.generateHash)({ plainText: `${code}` }),
            ttl: 120
        });
        event_email_1.emailEvent.emit("sendEmail", async () => {
            await (0, send_email_1.sendEmail)({
                to: email,
                subject,
                html: (0, templete_email_1.emailTemplete)({ title, otp: code.toString() })
            });
            await this.redis.incr(this.redis.maxTryOtpKey({ email, subject }));
        });
    }
    async confirmEmail({ otp, email }) {
        const account = await this.userModel.findOne({ filter: { email, confirmEmail: { $exists: false }, provider: user_enum_1.ProviderEnum.SYSTEM } });
        if (!account) {
            throw new domain_exception_1.NotFoundException(`fail to find matching account `);
        }
        const hashOtp = await this.redis.get(this.redis.otpKey({ email, subject: email_enum_1.EmailEnum.CONFIRM_EMAIL }));
        if (!hashOtp) {
            throw new domain_exception_1.NotFoundException("expired otp ");
        }
        if (!await (0, hash_security_1.compareHash)({ plainText: otp, cipherText: hashOtp })) {
            throw new domain_exception_1.ConflictException("invalid otp ");
        }
        account.confirmEmail = new Date();
        await account.save();
        await this.redis.deletekey(await this.redis.keys(this.redis.otpKey({ email })));
        return;
    }
    async resendConfirmEmail({ email }) {
        const account = await this.userModel.findOne({ filter: { email, confirmEmail: { $exists: false }, provider: user_enum_1.ProviderEnum.SYSTEM } });
        if (!account) {
            throw new domain_exception_1.NotFoundException(`fail to find matching account `);
        }
        await this.sendEmailOtp({ email, subject: email_enum_1.EmailEnum.CONFIRM_EMAIL, title: 'verify email ' });
        return;
    }
    Signup = async ({ username, email, password, phone }) => {
        const checkUserExist = await this.userModel.findOne({
            filter: { email },
            projection: 'email',
            options: { lean: true }
        });
        console.log({ checkUserExist });
        if (checkUserExist) {
            throw new domain_exception_1.ConflictException('email exist');
        }
        const user = await this.userModel.createOne({ data: {
                username,
                phone: phone ? await (0, encryption_security_1.generateEncryption)(phone) : undefined,
                email,
                password: await (0, hash_security_1.generateHash)({ plainText: password, salt: config_1.SALT_ROUND })
            } });
        if (!user) {
            throw new domain_exception_1.BadRequestException('fail to signup ');
        }
        this.sendEmailOtp({ email, subject: email_enum_1.EmailEnum.CONFIRM_EMAIL, title: "Verify Email" });
        return user.toJSON();
    };
}
exports.default = new AuthenticationService();
