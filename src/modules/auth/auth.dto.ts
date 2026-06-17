import {z} from "zod"
import { ConfirmEmail, Login, ResendConfirmEmail, Signup } from "./auth.validation"
// export interface LoginDto {
//     email:string;
//     password:string
// }
// export interface SignupDto extends LoginDto {
//     username:string;
// }

export  type SignupDto = z.infer<typeof Signup.body>
export  type LoginDto = z.infer<typeof Login.body>
export  type ConfirmEmailDto = z.infer<typeof ConfirmEmail.body>
export  type ResendConfirmEmailDto = z.infer<typeof ResendConfirmEmail.body>