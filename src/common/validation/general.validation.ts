import { Types } from 'mongoose'
import {z} from 'zod'
export const generalValidationFields = {
    id:z.string().refine(value=>{return Types.ObjectId.isValid(value) },"invalid object id"),

    email:z.email(),
    password:z.string(),
    phone:z.string({error:'phone is required'}).regex(/^(\+201|01)[0125][0-9]{8}$/),
    otp:z.string({error:'otp is required'}).regex(/^\d{6}$/),
    username:z.string({error:'username required'}).min(2,{error:'min is 2 char'}).max(25,{error:'max is 25 char'}),
    confirmPassword:z.string(),
    file:function(mimetype:string[]) {
        return z.strictObject({
            
        fieldname: z.string(),
        originalname:  z.string(),
        encoding: z.string(),
        mimetype:z.enum(mimetype),
        buffer:z.any().optional(),
        path:z.string().optional(),
        size: z.number()
        }).superRefine((args,ctx)=>{
            if (!args.path && !args.buffer) {
            ctx.addIssue({
                code:'custom',
                path:['buffer'],
                message:'buffer is required'
            })
        }
        })
    }
}

export const paginationValidationSchema = {
    query:z.strictObject({
        page:z.coerce.number().optional(),
        size:z.coerce.number().optional(),
        search:z.coerce.string().optional()
    })
}


export type paginationDto = z.infer<typeof paginationValidationSchema.query>