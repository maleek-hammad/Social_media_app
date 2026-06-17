import {z} from 'zod'
import { generalValidationFields } from '../../common/validation/general.validation'
export const Login = {
    body:z.object({
        email:generalValidationFields.email,
        password:generalValidationFields.password,
        FCM:z.string().optional()
    })
}
export const ResendConfirmEmail = {
    body:z.object({
        email:generalValidationFields.email,
    })
}
export const ConfirmEmail = {
    body:z.object({
        email:generalValidationFields.email,
        otp:generalValidationFields.otp,

    })
}
export const Signup = {
    body:Login.body.safeExtend({
        username:generalValidationFields.username,
        phone:generalValidationFields.phone.optional(),
        confirmPassword:generalValidationFields.confirmPassword
    }).refine((data)=>{
        return data.password === data.confirmPassword
    },{error:"password mis match confirm password"})
}