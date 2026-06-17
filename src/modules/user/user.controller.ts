import { type NextFunction, Request, type  Response, Router } from "express";
import { sucessResponse } from "../../common/response/sucess.response";
import userService from "./user.service";
import { authentication } from "../../middleware/auth.middleware";
import { authorization } from "../../middleware/authorization.middleware";
import { endPoint } from "./user.authorization";
import { TokenTypeEnum } from "../../common/enums/token.enum";
import { cloudFileUpload } from "../../common/utils/multer/cloud.multer";
import { fileFiledValidation } from "../../common/utils/multer/validation.multer";
import { chatRouter } from "../chat/index.js";
const router = Router()


router.get('/profile',
    authentication(),
    authorization(endPoint.profile),
    async(req:Request,res:Response,next:NextFunction)=>{
        const data = await userService.profile(req.user)
        return sucessResponse({res,data})
    })
    router.use('/:userId/chat',chatRouter)
router.patch('/profile-image',
    authentication(),
    cloudFileUpload({
        validation:fileFiledValidation.image
    }).single('attachment'),
    async(req:Request,res:Response,next:NextFunction)=>{
    const data = await userService.profileImage(req.file as Express.Multer.File,req.user)
    return sucessResponse({res,data})
})

router.post("/profile/rotate" ,authentication(TokenTypeEnum.REFRESH), async(req,res,next)=>{
    const result  = await userService.rotateToken(req.user,req.decoded as {jti:string,iat:number , sub:string})
    return sucessResponse({res,data:{result}})
})
router.post("/logout" ,authentication(), async(req,res,next)=>{
    const status  = await userService.logout(req.body,req.user,req.decoded as {jti:string,iat:number , sub:string})
    return sucessResponse({res,data:{status}})
})







export default router
