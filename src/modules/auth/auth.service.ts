
import { IUser } from "../../common/interfaces/index"
import { ConfirmEmailDto, LoginDto, ResendConfirmEmailDto, SignupDto } from "./auth.dto"
import { BadRequestException, ConflictException, NotFoundException } from "../../common/exceptions/domain.exception"
import { UserRepository } from "../../DB/repository/user.repository"
import { compareHash, generateHash } from "../../common/utils/security/hash.security"
import { SALT_ROUND } from "../../config/config"
import { generateEncryption } from "../../common/utils/security/encryption.security"
import { sendEmail } from "../../common/utils/email/send.email"
import { emailTemplete } from "../../common/utils/email/templete.email"
import { redisService, RedisService } from "../../common/services/redis.service"
import { EmailEnum } from "../../common/enums/email.enum"
import { emailEvent } from "../../common/utils/email/event.email"
import { createOtp } from "../../common/utils/otp"
import { ProviderEnum } from "../../common/enums/user.enum"
import { TokenService } from "../../common/services/token.service"
import { ILoginResponse } from "./auth.entity"
import { notificationService, NotificationService } from "../../common/services/notification.service.js"



class AuthenticationService{
    private userModel:UserRepository
    private readonly redis:RedisService
    private readonly token:TokenService
    private readonly notification:NotificationService

    constructor(){
        this.userModel = new UserRepository()
        this.token = new TokenService()
        this.redis = redisService
        this.notification =  notificationService
    }


        public async Login  ({email,password,FCM}:LoginDto):Promise<ILoginResponse> {
            const user = await this.userModel.findOne({filter:{email ,provider:ProviderEnum.SYSTEM, confirmEmail : {$exists :true}}})
            if (!user) {
                throw new NotFoundException(`user not found ` )
            }
            const match = await compareHash({plainText:password,cipherText:user.password })
            if (!match) {
                throw new NotFoundException(`user not found ` )
                
            }        
            if (FCM) {
                await this.redis.addFCM(user._id,FCM)
                const tokens = await this.redis.getFCMs(user._id)
                if (tokens?.length) {
                    await this.notification.sendNotifications({tokens,data:{title:'login',body:`new login at ${new Date()}`}})
                }
            }
            return await this.token.createLoginCredentials(user)
            
    }


    private async sendEmailOtp({email,subject,title}:{email:string,subject:EmailEnum,title:string}) {
        const isblocked = await this.redis.ttl(this.redis.blockOtpKey({email,subject}))
        if (isblocked > 0) {
            throw new BadRequestException(`sorry we can not request new otp while you are blocked please try again afte  ${isblocked}`)
        }
        const remainingOtpTTl = await this.redis.ttl(this.redis.otpKey({email,subject}))
        if (remainingOtpTTl > 0) {
            throw new BadRequestException(`sorry we can not request new otp until frist one get exp please try again after ${remainingOtpTTl}`)
        }
        const maxtry = parseInt(await this.redis.get(this.redis.maxTryOtpKey({email,subject})) ?? '0') || 0
        if (maxtry  >= 3) {
            await this.redis.set({
                key : this.redis.blockOtpKey({email,subject}),
                value:1,
                ttl:7*60
            })
            throw new BadRequestException(`sorry we can not request new otp while you have reatched the limit `);
        }

        const code = createOtp()
        await this.redis.set({
            key:this.redis.otpKey({email,subject}),
            value:await generateHash({plainText :`${code}`}),
            ttl:120
        })

        emailEvent.emit("sendEmail" , async () => {
            await sendEmail({
                to:email,
                subject,
                html:emailTemplete({title,otp:code.toString()})
            })
            await this.redis.incr(this.redis.maxTryOtpKey({email,subject}))
        })
    }

    public async confirmEmail({otp, email}:ConfirmEmailDto) {
        const account = await this.userModel.findOne({filter:{email , confirmEmail : {$exists :false},provider : ProviderEnum.SYSTEM}})
        if (!account) {
            throw new NotFoundException(`fail to find matching account ` )
        }
        const hashOtp = await this.redis.get(this.redis.otpKey({email,subject:EmailEnum.CONFIRM_EMAIL}) )
        if (!hashOtp) {
            throw new NotFoundException("expired otp ")
        }
        if (!await compareHash({plainText : otp , cipherText:hashOtp })) {
            throw new ConflictException("invalid otp ")
        }
        account.confirmEmail = new Date()
        await account.save()
        await this.redis.deletekey(await this.redis.keys(this.redis.otpKey({email})))
        return ;
    }

    public async resendConfirmEmail({email}:ResendConfirmEmailDto){
        const account = await this.userModel.findOne({filter:{email , confirmEmail : {$exists :false},provider : ProviderEnum.SYSTEM}})
        if (!account) {
            throw new NotFoundException(`fail to find matching account ` )
        }
        await this.sendEmailOtp({email,subject:EmailEnum.CONFIRM_EMAIL,title:'verify email '})
        return ;
    }

        public Signup = async ({username,email,password,phone}:SignupDto):Promise<IUser> => {

            const checkUserExist = await this.userModel.findOne({
                filter:{email},
                projection:'email',
                options:{lean:true}
            })
            console.log({checkUserExist});
            
            if (checkUserExist) {
                throw new ConflictException('email exist')
            }
            const user = await this.userModel.createOne({data:
                {
                    username,
                    phone:phone?await generateEncryption(phone):undefined,
                    email,
                    password : await generateHash({plainText:password,salt:SALT_ROUND})
                }})

        if (!user) {
            throw new BadRequestException('fail to signup ')
        }
        this.sendEmailOtp({email,subject:EmailEnum.CONFIRM_EMAIL,title:"Verify Email"})
        return user.toJSON() 
    }
}

export default new AuthenticationService() 