import { type NextFunction, type Request, type Response, Router } from "express";
import authServicce from "./auth.service";
import { sucessResponse } from "../../common/response/sucess.response";
import * as validatiors from "./auth.validation";
import { validation } from "../../middleware/validation.middleware";
import { ILoginResponse } from "./auth.entity.js";

const router = Router()

router.post('/login',
    validation(validatiors.Login),
    async (req:Request,res:Response,next:NextFunction):Promise<Response>=>{
        const data =await authServicce.Login(req.body)
    return sucessResponse<ILoginResponse>({res,data})
})
router.post('/signup',
    validation(validatiors.Signup),
    async(req:Request,res:Response,next:NextFunction):Promise<Response>=>{
    
    const data = await authServicce.Signup(req.body)
    return sucessResponse<any>({res,status:201,data})
})

    router.patch(
    "/confirm-email",
    validation(validatiors.ConfirmEmail),
    async (req, res, next) => {
    await authServicce.confirmEmail(req.body);
        return sucessResponse({ res });
    },
    );
    router.patch(
    "/resend-confirm-email",
    validation(validatiors.ResendConfirmEmail),
    async (req, res, next) => {
        await authServicce.resendConfirmEmail(req.body);
        return sucessResponse({ res });
    },
    );
export default router