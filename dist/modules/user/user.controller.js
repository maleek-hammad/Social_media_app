"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const sucess_response_1 = require("../../common/response/sucess.response");
const user_service_1 = __importDefault(require("./user.service"));
const auth_middleware_1 = require("../../middleware/auth.middleware");
const authorization_middleware_1 = require("../../middleware/authorization.middleware");
const user_authorization_1 = require("./user.authorization");
const token_enum_1 = require("../../common/enums/token.enum");
const cloud_multer_1 = require("../../common/utils/multer/cloud.multer");
const validation_multer_1 = require("../../common/utils/multer/validation.multer");
const index_js_1 = require("../chat/index.js");
const router = (0, express_1.Router)();
router.get('/profile', (0, auth_middleware_1.authentication)(), (0, authorization_middleware_1.authorization)(user_authorization_1.endPoint.profile), async (req, res, next) => {
    const data = await user_service_1.default.profile(req.user);
    return (0, sucess_response_1.sucessResponse)({ res, data });
});
router.use('/:userId/chat', index_js_1.chatRouter);
router.patch('/profile-image', (0, auth_middleware_1.authentication)(), (0, cloud_multer_1.cloudFileUpload)({
    validation: validation_multer_1.fileFiledValidation.image
}).single('attachment'), async (req, res, next) => {
    const data = await user_service_1.default.profileImage(req.file, req.user);
    return (0, sucess_response_1.sucessResponse)({ res, data });
});
router.post("/profile/rotate", (0, auth_middleware_1.authentication)(token_enum_1.TokenTypeEnum.REFRESH), async (req, res, next) => {
    const result = await user_service_1.default.rotateToken(req.user, req.decoded);
    return (0, sucess_response_1.sucessResponse)({ res, data: { result } });
});
router.post("/logout", (0, auth_middleware_1.authentication)(), async (req, res, next) => {
    const status = await user_service_1.default.logout(req.body, req.user, req.decoded);
    return (0, sucess_response_1.sucessResponse)({ res, data: { status } });
});
exports.default = router;
