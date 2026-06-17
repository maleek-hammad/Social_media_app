"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisService = exports.RedisService = void 0;
const redis_1 = require("redis");
const config_1 = require("../../config/config");
const email_enum_1 = require("../enums/email.enum");
class RedisService {
    client;
    constructor() {
        this.client = (0, redis_1.createClient)({ url: config_1.REDIS_URI });
        this.handleEvent();
    }
    handleEvent() {
        this.client.on('error', (error) => {
            console.log(`redis error ::: ${error}`);
        });
        this.client.on('ready', () => {
            console.log(`redis ready ::`);
        });
    }
    async connect() {
        await this.client.connect();
        console.log('REDIS CONNECT SUCCESSFULLY 👀');
    }
    set = async ({ key, value, ttl }) => {
        try {
            let data = typeof value === 'string' ? value : JSON.stringify(value);
            return ttl ? await this.client.set(key, data, { EX: ttl }) : await this.client.set(key, data);
        }
        catch (error) {
            console.log(`fail in radis set operation : ${error}`);
            return null;
        }
    };
    update = async ({ key, value, ttl }) => {
        try {
            if (!await this.client.exists(key)) {
                return 0;
            }
            return await this.set({ key, value, ttl });
        }
        catch (error) {
            console.log(`fail in radis update operation : ${error}`);
            return null;
        }
    };
    get = async (key) => {
        try {
            try {
                return JSON.parse(await this.client.get(key));
            }
            catch (error) {
                return await this.client.get(key);
            }
        }
        catch (error) {
            console.log(`fail in radis get operation : ${error}`);
            return;
        }
    };
    ttl = async (key) => {
        try {
            return await this.client.ttl(key);
        }
        catch (error) {
            console.log(`fail in radis ttl operation : ${error}`);
            return -2;
        }
    };
    exists = async (key) => {
        try {
            return await this.client.exists(key);
        }
        catch (error) {
            console.log(`fail in radis exists operation : ${error}`);
            return -2;
        }
    };
    incr = async (key) => {
        try {
            return await this.client.incr(key);
        }
        catch (error) {
            console.log(`fail in radis incr operation : ${error}`);
            return -2;
        }
    };
    expire = async ({ key, ttl }) => {
        try {
            return await this.client.EXPIRE(key, ttl);
        }
        catch (error) {
            console.log(`fail in radis expire operation : ${error}`);
            return 0;
        }
    };
    mGet = async (keys) => {
        try {
            if (!keys.length) {
                return 0;
            }
            return await this.client.mGet(keys);
        }
        catch (error) {
            console.log(`fail in radis mGet operation : ${error}`);
            return [];
        }
    };
    deletekey = async (key) => {
        try {
            if (!await this.client.exists(key)) {
                return 0;
            }
            return await this.client.del(key);
        }
        catch (error) {
            console.log(`fail in radis delete operation : ${error}`);
            return 0;
        }
    };
    keys = async (prefix) => {
        try {
            return await this.client.keys(`${prefix}*`);
        }
        catch (error) {
            console.log(`fail in radis keys operation : ${error}`);
            return [];
        }
    };
    revokeTokenKey = ({ userId, jti }) => {
        return `revoke::${userId} :: ${jti}`;
    };
    baseRevokeTokenKey = (userId) => {
        return `revoke::${userId.toString()}`;
    };
    otpKey = ({ email, subject = email_enum_1.EmailEnum.FORGOT_PASSWORD }) => {
        return `otp::user::${email}::${subject}`;
    };
    maxTryOtpKey = ({ email, subject = email_enum_1.EmailEnum.FORGOT_PASSWORD }) => {
        return `otp::user::${email}::${subject}::maxtry`;
    };
    blockOtpKey = ({ email, subject = email_enum_1.EmailEnum.FORGOT_PASSWORD }) => {
        return `otp::user::${email}::${subject}::block`;
    };
    FCM_Key = (userId) => {
        return `user:FCM:${userId.toString()}`;
    };
    async addFCM(userId, FCMToken) {
        return await this.client.sAdd(this.FCM_Key(userId), FCMToken);
    }
    async removeFCM(userId, FCMToken) {
        return await this.client.sRem(this.FCM_Key(userId), FCMToken);
    }
    async getFCMs(userId) {
        return await this.client.sMembers(this.FCM_Key(userId));
    }
    async hasFCMs(userId) {
        return await this.client.sCard(this.FCM_Key(userId));
    }
    async removeFCMUser(userId) {
        return await this.client.del(this.FCM_Key(userId));
    }
    SocketKey(userId) {
        return `user:sockets:${userId.toString()}`;
    }
    async addSocket(userId, socketId) {
        return await this.client.sAdd(this.SocketKey(userId), socketId);
    }
    async removeSocket(userId, socketId) {
        return await this.client.sRem(this.SocketKey(userId), socketId);
    }
    async getSockets(userId) {
        return await this.client.sMembers(this.SocketKey(userId));
    }
    async hasSockets(userId) {
        return await this.client.sCard(this.SocketKey(userId));
    }
    async removeUser(userId) {
        return await this.client.del(this.SocketKey(userId));
    }
}
exports.RedisService = RedisService;
exports.redisService = new RedisService();
