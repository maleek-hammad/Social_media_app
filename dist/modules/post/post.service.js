"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postService = exports.PostService = void 0;
const mongoose_1 = require("mongoose");
const user_repository_js_1 = require("../../DB/repository/user.repository.js");
const redis_service_js_1 = require("../../common/services/redis.service.js");
const index_js_1 = require("../../common/services/index.js");
const post_repository_js_1 = require("../../DB/repository/post.repository.js");
const domain_exception_js_1 = require("../../common/exceptions/domain.exception.js");
const node_crypto_1 = require("node:crypto");
const post_js_1 = require("../../common/utils/post.js");
const objectid_js_1 = require("../../common/utils/objectid.js");
class PostService {
    userModel;
    postModel;
    redis;
    notification;
    constructor() {
        this.userModel = new user_repository_js_1.UserRepository();
        this.postModel = new post_repository_js_1.postRepository();
        this.redis = redis_service_js_1.redisService;
        this.notification = index_js_1.notificationService;
    }
    async createPost({ content, avilability, tags, files = [] }, user) {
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
        const folderId = (0, node_crypto_1.randomUUID)();
        const post = await this.postModel.createOne({
            data: {
                createdBy: user._id,
                content: content,
                attachments: files,
                avilability,
                folderId,
                tags: mentions
            }
        });
        if (!post) {
            throw new domain_exception_js_1.BadRequestException('fail to create post');
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({ tokens: FCM_tokens,
                data: {
                    title: "post mention",
                    body: JSON.stringify({ message: `${user.username} mentioned you in his post`, postId: post._id })
                } });
        }
        return post.toJSON();
    }
    async deletePost({ postId }, user) {
        const post = await this.postModel.findOne({
            filter: { _id: postId, createdBy: user._id }
        });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException('fail to find post');
        }
        const deletedPost = await this.postModel.deleteOne({ filter: { _id: postId, createdBy: user._id } });
        if (!deletedPost.deletedCount) {
            throw new domain_exception_js_1.BadRequestException('fail to delete post');
        }
        return `post deleted sucessfully:: ${post._id}`;
    }
    async updatePost({ postId }, { content, avilability, tags, files = [], removeFiles = [], removeTags = [] }, user) {
        const post = await this.postModel.findOne({
            filter: { _id: postId, createdBy: user._id }
        });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException('fail to find post');
        }
        if (!post.content && !content && !files?.length && post.attachments?.length == removeFiles.length) {
            throw new domain_exception_js_1.BadRequestException('we cannot leave empty post');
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
        const updatedPost = await this.postModel.findOneAndUpdate({
            filter: {
                _id: postId, createdBy: user._id
            },
            update: [
                {
                    $set: {
                        content: content || post.content,
                        avilability: Number(avilability || post.avilability),
                        updatedBy: user._id,
                        files: {
                            $setUnion: [
                                {
                                    $setDifference: [
                                        '$files',
                                        removeFiles
                                    ]
                                },
                                files
                            ]
                        },
                        tags: {
                            $setUnion: [
                                {
                                    $setDifference: [
                                        '$tags',
                                        removeTags.map(ele => { return (0, objectid_js_1.toObjectId)(ele); })
                                    ]
                                },
                                mentions
                            ]
                        },
                    }
                }
            ]
        });
        if (!updatedPost) {
            throw new domain_exception_js_1.BadRequestException('fail to update post');
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({ tokens: FCM_tokens,
                data: {
                    title: "post mention",
                    body: JSON.stringify({ message: `${user.username} mentioned you in his post`, postId: post._id })
                } });
        }
        return updatedPost.toJSON();
    }
    async reactPost({ postId }, { react }, user) {
        const post = await this.postModel.findOneAndUpdate({
            filter: {
                _id: postId,
                $or: (0, post_js_1.getAvilability)(user)
            },
            update: {
                ...(Number(react) > 0 ? { $addToSet: { likes: user._id } } : { $pull: { likes: user._id } })
            }
        });
        if (!post) {
            throw new domain_exception_js_1.NotFoundException('fail to find post');
        }
        return post.toJSON();
    }
    async postList({ search, size, page }, user) {
        const posts = await this.postModel.paginate({ filter: {
                $or: (0, post_js_1.getAvilability)(user),
                ...(search ? { content: { $regex: search, $options: 'i' } } : {})
            },
            page, size,
            options: { populate: [{ path: "comments", populate: [{ path: 'reply' }] }] }
        });
        return posts;
    }
}
exports.PostService = PostService;
exports.postService = new PostService();
