"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentService = exports.CommentService = void 0;
const mongoose_1 = require("mongoose");
const user_repository_js_1 = require("../../DB/repository/user.repository.js");
const redis_service_js_1 = require("../../common/services/redis.service.js");
const index_js_1 = require("../../common/services/index.js");
const post_repository_js_1 = require("../../DB/repository/post.repository.js");
const domain_exception_js_1 = require("../../common/exceptions/domain.exception.js");
const comment_repository_js_1 = require("../../DB/repository/comment.repository.js");
const post_js_1 = require("../../common/utils/post.js");
class CommentService {
    userModel;
    postModel;
    commentModel;
    redis;
    notification;
    constructor() {
        this.userModel = new user_repository_js_1.UserRepository();
        this.postModel = new post_repository_js_1.postRepository();
        this.commentModel = new comment_repository_js_1.commentRepository();
        this.redis = redis_service_js_1.redisService;
        this.notification = index_js_1.notificationService;
    }
    async createComment({ postId }, { content, tags, files = [] }, user) {
        const post = await this.postModel.findOne({ filter: { _id: postId, $or: (0, post_js_1.getAvilability)(user) } });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException('post not found');
        }
        const mentions = [];
        const FCM_tokens = [];
        if (tags?.length) {
            const mentionedAccounts = await this.userModel.find({
                filter: {
                    _id: { $in: tags }
                }
            });
            if (mentionedAccounts.length != tags.length) {
                throw new domain_exception_js_1.NotFoundException('fail to find mentioned accont');
            }
            for (const tag of tags) {
                mentions.push(mongoose_1.Types.ObjectId.createFromHexString(tag));
                (await this.redis.getFCMs((tag))).map((token) => {
                    FCM_tokens.push(token);
                });
            }
        }
        const comment = await this.commentModel.createOne({
            data: {
                createdBy: user._id,
                content: content,
                attachments: files,
                postId: post._id,
                tags: mentions
            }
        });
        if (!comment) {
            throw new domain_exception_js_1.BadRequestException('fail to create comment');
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({ tokens: FCM_tokens,
                data: {
                    title: "post mention",
                    body: JSON.stringify({ message: `${user.username} mentioned you in his comment`, postId: post._id, commentId: comment._id })
                } });
        }
        return comment.toJSON();
    }
    async deleteComment({ postId, commentId }, user) {
        const post = await this.postModel.findOne({ filter: { _id: postId, $or: (0, post_js_1.getAvilability)(user) } });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException('post not found');
        }
        const comment = await this.commentModel.findOne({ filter: { _id: commentId } });
        if (!comment) {
            throw new domain_exception_js_1.BadRequestException('fail to create comment');
        }
        const deletedComment = await this.commentModel.deleteOne({ filter: { _id: comment._id, createdBy: comment.createdBy } });
        if (!deletedComment.deletedCount) {
            throw new domain_exception_js_1.BadRequestException('fail to delete comment');
        }
        return `comment deleted successfull`;
    }
    async replayComment({ postId, commentId }, { content, tags, files = [] }, user) {
        const post = await this.postModel.findOne({ filter: { _id: postId, $or: (0, post_js_1.getAvilability)(user) } });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException('post not found');
        }
        const comment = await this.commentModel.findOne({ filter: { _id: commentId } });
        if (!comment) {
            throw new domain_exception_js_1.NotFoundException('comment not found');
        }
        const mentions = [];
        const FCM_tokens = [];
        if (tags?.length) {
            const mentionedAccounts = await this.userModel.find({
                filter: {
                    _id: { $in: tags }
                }
            });
            if (mentionedAccounts.length != tags.length) {
                throw new domain_exception_js_1.NotFoundException('fail to find mentioned accont');
            }
            for (const tag of tags) {
                mentions.push(mongoose_1.Types.ObjectId.createFromHexString(tag));
                (await this.redis.getFCMs((tag))).map((token) => {
                    FCM_tokens.push(token);
                });
            }
        }
        const replaycomment = await this.commentModel.createOne({
            data: {
                createdBy: user._id,
                content: content,
                attachments: files,
                postId: post._id,
                commentId: comment._id,
                tags: mentions
            }
        });
        if (!replaycomment) {
            throw new domain_exception_js_1.BadRequestException('fail to replay comment');
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({ tokens: FCM_tokens,
                data: {
                    title: "post mention",
                    body: JSON.stringify({ message: `${user.username} mentioned you in his comment`, postId: post._id, commentId: comment._id })
                } });
        }
        return replaycomment.toJSON();
    }
}
exports.CommentService = CommentService;
exports.commentService = new CommentService();
