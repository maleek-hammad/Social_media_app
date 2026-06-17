import { HydratedDocument } from "mongoose";
import { IUser } from "../../common/interfaces/user.interface.js";
import { redisService, RedisService } from "../../common/services/redis.service.js";
import { LogoutEnum } from "../../common/enums/token.enum.js";
import { TokenService } from "../../common/services/token.service.js";
import { ConflictException } from "../../common/exceptions/domain.exception.js";
import { ChatRepository } from "../../DB/repository/chat.repository.js";
import { IChat } from "../../common/interfaces/chat.interface.js";
import { ChatEnum } from "../../common/enums/chat.enum.js";


// import { s3Service, S3Service } from "../../common/services/s3.service.js";

export class UserService {
    private readonly redis:RedisService
    private readonly token:TokenService
    private readonly chatrepository:ChatRepository
    // private readonly usermodel:UserRepository
    // private readonly s3 : S3Service
    constructor(){
        this.redis = redisService
        // this.usermodel = new UserRepository()
        this.token = new TokenService()
        this.chatrepository = new ChatRepository()
        // this.s3 = s3Service
    }
async profile(user: HydratedDocument<IUser>): Promise<{user:IUser , groups:HydratedDocument<IChat>[]}>{
    const populatedUser = await user.populate("friends")
    const groups = await this.chatrepository.find({
        filter:{type:ChatEnum.OVM,participants:{$in:[user._id]}}

    })
    return { user: populatedUser.toJSON() ,groups}
}
    async profileImage(file:Express.Multer.File,user:HydratedDocument<IUser>){
        // user.profilePicture = await this.s3.uploadAssets({
        //     file,
        //     path:`Users/${user._id.toString()}/profile`
        // })
        // await user.save()
        return user.toJSON()
    }
    async logout ({flag}:{flag:LogoutEnum},user:HydratedDocument<IUser>,{jti,iat , sub}:{jti:string,iat:number , sub:string}):Promise<number>{ 
        let status = 200
        switch (flag) {
            case LogoutEnum.ALL:
                user.changeCredentialTime = new Date()
                await user.save()
                await this.redis.deletekey(await this.redis.keys(this.redis.baseRevokeTokenKey(sub)))
                break;
                
            default:
                await this.token.createRevokeToken({
                userId:sub,
                jti,
                ttl : iat +31104000
        })
                status = 201
                break;
        }
        return status
    }
    
    async rotateToken (user:HydratedDocument<IUser>,{jti,iat,sub}:{jti:string,iat:number , sub:string}){
        if ((iat +3600 ) * 1000 >= Date.now() + (30000)) {
            throw new ConflictException('current access token still valid ')
        }
        await this.token.createRevokeToken({
            userId:sub,
            jti,
            ttl : iat +31104000
        })
        
        return this.token.createLoginCredentials(user)
}
    
}



export default new UserService()