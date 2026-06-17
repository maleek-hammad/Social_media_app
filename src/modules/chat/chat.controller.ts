import  { NextFunction, Request, Response, Router } from "express"
import { authentication } from "../../middleware/auth.middleware.js"
import { sucessResponse } from "../../common/response/sucess.response.js"
import { chatService } from "./chat.service.js"


const router = Router({mergeParams:true})

router.get('/',
    authentication(),
    async (req:Request,res:Response,next:NextFunction)=>{
        
    const chat = await chatService.getChat(req.params.userId as string , req.user)
    return sucessResponse({res,data:{chat}})
})
router.get('/group/:groupId',
    authentication(),
    async (req:Request,res:Response,next:NextFunction)=>{
    const chat = await chatService.getChatGroup(req.params.groupId as string, req.user)
    return sucessResponse({res,data:{chat}})
})
router.post('/group',
    authentication(),
    async (req:Request,res:Response,next:NextFunction)=>{
    const chat = await chatService.createGroup(req.body, req.user)
    return sucessResponse({res,data:{chat}})
})
export default router