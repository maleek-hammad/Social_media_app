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
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_js_1 = require("../../middleware/auth.middleware.js");
const cloud_multer_js_1 = require("../../common/utils/multer/cloud.multer.js");
const validation_multer_js_1 = require("../../common/utils/multer/validation.multer.js");
const vaildators = __importStar(require("./comment.validation.js"));
const validation_middleware_js_1 = require("../../middleware/validation.middleware.js");
const sucess_response_js_1 = require("../../common/response/sucess.response.js");
const comment_service_js_1 = require("./comment.service.js");
const router = (0, express_1.Router)({ mergeParams: true });
router.post('/', (0, auth_middleware_js_1.authentication)(), (0, cloud_multer_js_1.cloudFileUpload)({ validation: validation_multer_js_1.fileFiledValidation.image }).array('attachments', 2), (0, validation_middleware_js_1.validation)(vaildators.createComment), async (req, res, next) => {
    const data = await comment_service_js_1.commentService.createComment(req.params, { ...req.body, files: req.files }, req.user);
    return (0, sucess_response_js_1.sucessResponse)({ res, status: 201, data });
});
router.post('/:commentId/reply', (0, auth_middleware_js_1.authentication)(), (0, cloud_multer_js_1.cloudFileUpload)({ validation: validation_multer_js_1.fileFiledValidation.image }).array('attachments', 2), (0, validation_middleware_js_1.validation)(vaildators.replyComment), async (req, res, next) => {
    const data = await comment_service_js_1.commentService.replayComment(req.params, { ...req.body, files: req.files }, req.user);
    return (0, sucess_response_js_1.sucessResponse)({ res, status: 201, data });
});
router.delete('/:commentId', (0, auth_middleware_js_1.authentication)(), (0, validation_middleware_js_1.validation)(vaildators.deleteComment), async (req, res, next) => {
    const data = await comment_service_js_1.commentService.deleteComment(req.params, req.user);
    return (0, sucess_response_js_1.sucessResponse)({ res, status: 200, data });
});
exports.default = router;
