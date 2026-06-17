"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const redis_service_js_1 = require("../../common/services/redis.service.js");
const token_enum_js_1 = require("../../common/enums/token.enum.js");
const token_service_js_1 = require("../../common/services/token.service.js");
const domain_exception_js_1 = require("../../common/exceptions/domain.exception.js");
const chat_repository_js_1 = require("../../DB/repository/chat.repository.js");
const chat_enum_js_1 = require("../../common/enums/chat.enum.js");
class UserService {
    redis;
    token;
    chatrepository;
    constructor() {
        this.redis = redis_service_js_1.redisService;
        this.token = new token_service_js_1.TokenService();
        this.chatrepository = new chat_repository_js_1.ChatRepository();
    }
    async profile(user) {
        const populatedUser = await user.populate("friends");
        const groups = await this.chatrepository.find({
            filter: { type: chat_enum_js_1.ChatEnum.OVM, participants: { $in: [user._id] } }
        });
        return { user: populatedUser.toJSON(), groups };
    }
    async profileImage(file, user) {
        return user.toJSON();
    }
    async logout({ flag }, user, { jti, iat, sub }) {
        let status = 200;
        switch (flag) {
            case token_enum_js_1.LogoutEnum.ALL:
                user.changeCredentialTime = new Date();
                await user.save();
                await this.redis.deletekey(await this.redis.keys(this.redis.baseRevokeTokenKey(sub)));
                break;
            default:
                await this.token.createRevokeToken({
                    userId: sub,
                    jti,
                    ttl: iat + 31104000
                });
                status = 201;
                break;
        }
        return status;
    }
    async rotateToken(user, { jti, iat, sub }) {
        if ((iat + 3600) * 1000 >= Date.now() + (30000)) {
            throw new domain_exception_js_1.ConflictException('current access token still valid ');
        }
        await this.token.createRevokeToken({
            userId: sub,
            jti,
            ttl: iat + 31104000
        });
        return this.token.createLoginCredentials(user);
    }
}
exports.UserService = UserService;
exports.default = new UserService();
