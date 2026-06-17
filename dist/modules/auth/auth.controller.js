"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const sucess_response_1 = require("../../common/response/sucess.response");
const validatiors = __importStar(require("./auth.validation"));
const validation_middleware_1 = require("../../middleware/validation.middleware");
const router = (0, express_1.Router)();
router.post('/login', (0, validation_middleware_1.validation)(validatiors.Login), async (req, res, next) => {
    const data = await auth_service_1.default.Login(req.body);
    return (0, sucess_response_1.sucessResponse)({ res, data });
});
router.post('/signup', (0, validation_middleware_1.validation)(validatiors.Signup), async (req, res, next) => {
    const data = await auth_service_1.default.Signup(req.body);
    return (0, sucess_response_1.sucessResponse)({ res, status: 201, data });
});
router.patch("/confirm-email", (0, validation_middleware_1.validation)(validatiors.ConfirmEmail), async (req, res, next) => {
    await auth_service_1.default.confirmEmail(req.body);
    return (0, sucess_response_1.sucessResponse)({ res });
});
router.patch("/resend-confirm-email", (0, validation_middleware_1.validation)(validatiors.ResendConfirmEmail), async (req, res, next) => {
    await auth_service_1.default.resendConfirmEmail(req.body);
    return (0, sucess_response_1.sucessResponse)({ res });
});
exports.default = router;
