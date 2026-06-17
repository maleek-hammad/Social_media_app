"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRepository = void 0;
const post_model_1 = require("../models/post.model");
const base_repository_1 = require("./base.repository");
class postRepository extends base_repository_1.DatabaseRepository {
    constructor() {
        super(post_model_1.PostModel);
    }
}
exports.postRepository = postRepository;
