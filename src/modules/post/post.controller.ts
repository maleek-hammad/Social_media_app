import {type NextFunction,type Request,type Response, Router } from "express";
import { authentication } from "../../middleware/auth.middleware.js";
import { cloudFileUpload } from "../../common/utils/multer/cloud.multer.js";
import { fileFiledValidation } from "../../common/utils/multer/validation.multer.js";
import * as vaildators from './post.validation'
import { validation } from "../../middleware/validation.middleware.js";
import { sucessResponse } from "../../common/response/sucess.response.js";
import { postService} from "./post.service.js";
import { paginationDto, paginationValidationSchema } from "../../common/validation/general.validation.js";
import { DeletePostParamsDto, ReactPostParamsDto, ReactPostQueryDto, UpdatePostBodyDto, UpdatePostParamsDto } from "./post.dto.js";
import { commentRouter } from "../comment/index.js";
const router = Router()



router.use('/:postId/comment',commentRouter)





router.get('/',
    authentication(),
    validation(paginationValidationSchema),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await postService.postList(req.query as paginationDto,req.user)

        return sucessResponse({res,status:200,data})
})

router.post('/',
    authentication(),
    cloudFileUpload({validation:fileFiledValidation.image}).array('attachments',2),
    validation(vaildators.createPost),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await postService.createPost({...req.body,files:req.files},req.user)

        return sucessResponse({res,status:201,data})
})
router.patch('/:postId',
    authentication(),
    validation(vaildators.updatePost),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await postService.updatePost(req.params as UpdatePostParamsDto,req.body as UpdatePostBodyDto,req.user)

        return sucessResponse({res,status:201,data})
})
router.patch('/:postId/react',
    authentication(),
    validation(vaildators.reactPost),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await postService.reactPost(req.params as ReactPostParamsDto,req.query as unknown as  ReactPostQueryDto,req.user)

        return sucessResponse({res,status:201,data})
})
router.delete('/:postId',
    authentication(),
    validation(vaildators.deletePost),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data = await postService.deletePost(req.params as DeletePostParamsDto,req.user)

        return sucessResponse({res,status:200,data})
})



export default router