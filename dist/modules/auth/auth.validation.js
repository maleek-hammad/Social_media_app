"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Signup = exports.ConfirmEmail = exports.ResendConfirmEmail = exports.Login = void 0;
const zod_1 = require("zod");
const general_validation_1 = require("../../common/validation/general.validation");
exports.Login = {
    body: zod_1.z.object({
        email: general_validation_1.generalValidationFields.email,
        password: general_validation_1.generalValidationFields.password,
        FCM: zod_1.z.string().optional()
    })
};
exports.ResendConfirmEmail = {
    body: zod_1.z.object({
        email: general_validation_1.generalValidationFields.email,
    })
};
exports.ConfirmEmail = {
    body: zod_1.z.object({
        email: general_validation_1.generalValidationFields.email,
        otp: general_validation_1.generalValidationFields.otp,
    })
};
exports.Signup = {
    body: exports.Login.body.safeExtend({
        username: general_validation_1.generalValidationFields.username,
        phone: general_validation_1.generalValidationFields.phone.optional(),
        confirmPassword: general_validation_1.generalValidationFields.confirmPassword
    }).refine((data) => {
        return data.password === data.confirmPassword;
    }, { error: "password mis match confirm password" })
};
