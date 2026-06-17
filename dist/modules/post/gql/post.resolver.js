"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postResolver = exports.PostResolver = void 0;
const post_service_js_1 = require("../post.service.js");
const validation_middleware_js_1 = require("../../../middleware/validation.middleware.js");
const general_validation_js_1 = require("../../../common/validation/general.validation.js");
const post_validation_js_1 = require("../post.validation.js");
class PostResolver {
    postService;
    constructor() {
        this.postService = post_service_js_1.postService;
    }
    postList = async (parent, args, { user }) => {
        await (0, validation_middleware_js_1.GQLValidation)(general_validation_js_1.paginationValidationSchema.query, args);
        const data = await this.postService.postList(args, user);
        return { message: 'done', data };
    };
    reactOnPost = async (parent, { postId, react }, { user }) => {
        await (0, validation_middleware_js_1.GQLValidation)(post_validation_js_1.reactPostGQL, { postId, react });
        const data = await this.postService.reactPost({ postId }, { react }, user);
        return { message: 'done', data };
    };
}
exports.PostResolver = PostResolver;
exports.postResolver = new PostResolver();
