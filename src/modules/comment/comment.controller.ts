import {type NextFunction,type Request,type Response, Router } from "express";
import { authentication } from "../../middleware/auth.middleware.js";
import { cloudFileUpload } from "../../common/utils/multer/cloud.multer.js";
import { fileFiledValidation } from "../../common/utils/multer/validation.multer.js";
import * as vaildators from './comment.validation.js'
import { validation } from "../../middleware/validation.middleware.js";
import { sucessResponse } from "../../common/response/sucess.response.js";
import { commentService} from "./comment.service.js";
import { CreateCommentBodyDto, CreateCommentParamsDto, DeleteCommentParamsDto, ReplyCommentParamsDto} from "./comment.dto.js";
const router = Router({mergeParams:true})






router.post('/',
    authentication(),
    cloudFileUpload({validation:fileFiledValidation.image}).array('attachments',2),
    validation(vaildators.createComment),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await commentService.createComment(req.params as CreateCommentParamsDto,{...req.body,files:req.files} as CreateCommentBodyDto,req.user)

        return sucessResponse({res,status:201,data})
})
router.post('/:commentId/reply',
    authentication(),
    cloudFileUpload({validation:fileFiledValidation.image}).array('attachments',2),
    validation(vaildators.replyComment),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await commentService.replayComment(req.params as ReplyCommentParamsDto,{...req.body,files:req.files} as CreateCommentBodyDto,req.user)

        return sucessResponse({res,status:201,data})
})
router.delete('/:commentId',
    authentication(),
    validation(vaildators.deleteComment),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await commentService.deleteComment(req.params as DeleteCommentParamsDto,req.user)

        return sucessResponse({res,status:200,data})
})


export default router