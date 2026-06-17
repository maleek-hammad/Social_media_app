import userService, { UserService } from "../user.service.js"

import { HydratedDocument } from "mongoose"
import { IUser } from "../../../common/interfaces/user.interface.js"
import { JwtPayload } from "jsonwebtoken"
import { GQLAuthorization } from "../../../middleware/authorization.middleware.js"
import { endPoint } from "../user.authorization.js"
import { GQLValidation } from "../../../middleware/validation.middleware.js"
import { profileGQL } from "../user.validation.js"


export class UserResolver {
    private userService : UserService
    constructor(){
        this.userService = userService
    }
    profile = async(parent:unknown,args:{search? :string},{user,decoded}:{user:HydratedDocument<IUser>,decoded:JwtPayload}) =>{
        await GQLAuthorization(endPoint.profile,user)
        await GQLValidation<{search? :string}>(profileGQL,args)
        const data =await this.userService.profile(user)
        return {message :'welcome malek' , data}
    }
}



export const userResolver = new UserResolver()