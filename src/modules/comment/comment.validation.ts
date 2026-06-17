import {z} from 'zod'

import { generalValidationFields } from '../../common/validation/general.validation.js'
import { fileFiledValidation } from '../../common/utils/multer/validation.multer.js'
export const createComment = {
            params:z.strictObject({
        postId:generalValidationFields.id,
        
    }),
    body:z.strictObject({
        content:z.string().optional(),
        files:z.array(generalValidationFields.file(fileFiledValidation.image)).optional(),
        tags:z.array(generalValidationFields.id).optional(),

    }).superRefine((args,ctx)=>{
        if (!args.files?.length && !args.content) {
            ctx.addIssue({
                code:'custom',
                path:['content'],
                message:'content is required'
            })
        }
        if (args.tags?.length) {
            const uniqueTags = [...new Set(args.tags)]
            if (uniqueTags.length != args.tags.length) {
                ctx.addIssue({
                code:'custom',
                path:['tags'],
                message:'Duplicated tags '
                })
            }

        }
    })
    
}
export const replyComment = {
            params:z.strictObject({
        postId:generalValidationFields.id,
        commentId:generalValidationFields.id,
    }),
    body:createComment.body
    
}
export const deleteComment = {
            params:z.strictObject({
        postId:generalValidationFields.id,
        commentId:generalValidationFields.id,
    })
    
}
