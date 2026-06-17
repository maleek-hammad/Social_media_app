"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRepository = void 0;
const comment_model_1 = require("../models/comment.model");
const base_repository_1 = require("./base.repository");
class commentRepository extends base_repository_1.DatabaseRepository {
    constructor() {
        super(comment_model_1.CommentModel);
    }
}
exports.commentRepository = commentRepository;
