"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_js_1 = require("../../middleware/auth.middleware.js");
const sucess_response_js_1 = require("../../common/response/sucess.response.js");
const chat_service_js_1 = require("./chat.service.js");
const router = (0, express_1.Router)({ mergeParams: true });
router.get('/', (0, auth_middleware_js_1.authentication)(), async (req, res, next) => {
    const chat = await chat_service_js_1.chatService.getChat(req.params.userId, req.user);
    return (0, sucess_response_js_1.sucessResponse)({ res, data: { chat } });
});
router.get('/group/:groupId', (0, auth_middleware_js_1.authentication)(), async (req, res, next) => {
    const chat = await chat_service_js_1.chatService.getChatGroup(req.params.groupId, req.user);
    return (0, sucess_response_js_1.sucessResponse)({ res, data: { chat } });
});
router.post('/group', (0, auth_middleware_js_1.authentication)(), async (req, res, next) => {
    const chat = await chat_service_js_1.chatService.createGroup(req.body, req.user);
    return (0, sucess_response_js_1.sucessResponse)({ res, data: { chat } });
});
exports.default = router;
