import {z} from 'zod'
import { AvilabilityEnum } from '../../common/enums/post.enum.js'
import { Types } from 'mongoose'
import { generalValidationFields } from '../../common/validation/general.validation.js'
import { fileFiledValidation } from '../../common/utils/multer/validation.multer.js'
export const createPost = {
    body:z.strictObject({
        content:z.string().optional(),
        files:z.array(generalValidationFields.file(fileFiledValidation.image)).optional(),
        tags:z.array(z.string()).optional(),
        avilability:z.coerce.number().default(AvilabilityEnum.PUPLIC),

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
            for (const tag of args.tags) {
                if (!Types.ObjectId.isValid(tag)) {
                    ctx.addIssue({
                    code:'custom',
                    path:['tags'],
                    message:`invalid tags object id ${tag}`
                })
                }
            }
        }
    })
    
}
export const updatePost = {
        params:z.strictObject({
        postId:generalValidationFields.id
    }),
    body:z.strictObject({
        content:z.string().optional(),
        files:z.array(generalValidationFields.file(fileFiledValidation.image)).optional(),
        removeFiles:z.array(z.string()).optional(),
        removeTags:z.array(z.string()).optional(),
        tags:z.array(generalValidationFields.id).optional(),
        avilability:z.coerce.number().optional(),

    }).superRefine((args,ctx)=>{
        if (!Object.values(args)?.length) {
            ctx.addIssue({
                code:'custom',
                message:'insert data to  update'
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
export const reactPost = {
    params:z.strictObject({
        postId:generalValidationFields.id
    }),
    query:z.strictObject({
        react:z.coerce.number()
    })
}
export const reactPostGQL = z.strictObject({
        postId:generalValidationFields.id,
        react:z.coerce.number()
    })

export const deletePost = {
    params:z.strictObject({
        postId:generalValidationFields.id
    }),
}