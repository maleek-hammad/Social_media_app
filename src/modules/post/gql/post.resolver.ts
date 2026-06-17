
import { postService, PostService } from "../post.service.js"

import { HydratedDocument } from "mongoose";
import { IUser } from "../../../common/interfaces/user.interface.js";
import { GQLValidation } from "../../../middleware/validation.middleware.js";
import { paginationDto, paginationValidationSchema } from "../../../common/validation/general.validation.js";
import { reactPostGQL } from "../post.validation.js";
import { ReactPostArgsDto } from "../post.dto.js";


export class PostResolver {
    private postService:PostService;
    constructor(){
        this.postService = postService
    }
    postList = async (parent:unknown,args:paginationDto,{user}:{user:HydratedDocument<IUser>}) => {
        await GQLValidation<paginationDto>(paginationValidationSchema.query,args)
        const data = await this.postService.postList(args,user )
        return{message:'done' , data}
    }
    reactOnPost = async (parent:unknown,{postId,react}:ReactPostArgsDto,{user}:{user:HydratedDocument<IUser>}) => {
        await GQLValidation<ReactPostArgsDto>(reactPostGQL,{postId,react})
        const data = await this.postService.reactPost({postId},{react},user )
        return{message:'done' , data}
    }
}



export const postResolver = new PostResolver()