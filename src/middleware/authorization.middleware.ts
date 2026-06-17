import type { NextFunction, Request, Response } from "express"
import { ForbiddenException, MapGraphQlError } from "../common/exceptions/domain.exception"
import { RoleEnum } from "../common/enums/user.enum"
import { HydratedDocument } from "mongoose"
import { IUser } from "../common/interfaces/user.interface.js"

export const authorization =  (accessRoles :RoleEnum[]) => {
    return async (req:Request,res:Response,next:NextFunction) => {
        if (!accessRoles.includes) {
            throw new ForbiddenException('not authroized account')
        }
        next()
    }
}
export const GQLAuthorization =  async(accessRoles :RoleEnum[],user:HydratedDocument<IUser>):Promise<Boolean> => {

        if (!accessRoles.includes(user.role)) {
            throw MapGraphQlError(new ForbiddenException('not authroized account '))
        }
        return true    
    }