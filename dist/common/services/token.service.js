"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_js_1 = require("../../config/config.js");
const user_enum_js_1 = require("../enums/user.enum.js");
const token_enum_js_1 = require("../enums/token.enum.js");
const domain_exception_js_1 = require("../exceptions/domain.exception.js");
const user_repository_js_1 = require("../../DB/repository/user.repository.js");
const redis_service_js_1 = require("./redis.service.js");
const node_crypto_1 = require("node:crypto");
class TokenService {
    userRepository;
    redis;
    constructor() {
        this.userRepository = new user_repository_js_1.UserRepository();
        this.redis = redis_service_js_1.redisService;
    }
    sign = async ({ payload, secret = config_js_1.USER_ACCESS_TOKEN_SECRET_KEY, options }) => {
        return jsonwebtoken_1.default.sign(payload, secret, options);
    };
    verify = async ({ token, secret = config_js_1.USER_ACCESS_TOKEN_SECRET_KEY, }) => {
        return jsonwebtoken_1.default.verify(token, secret);
    };
    detectTokenSignature = async (role) => {
        let Signatures;
        switch (role) {
            case user_enum_js_1.RoleEnum.ADMIN:
                Signatures = {
                    accessSignature: config_js_1.SYSTEM_ACCESS_TOKEN_SECRET_KEY,
                    refreshSignature: config_js_1.SYSTEM_REFRESH_ACCESS_TOKEN_SECRET_KEY
                };
                break;
            default:
                Signatures = {
                    accessSignature: config_js_1.USER_ACCESS_TOKEN_SECRET_KEY,
                    refreshSignature: config_js_1.USER_REFRESH_ACCESS_TOKEN_SECRET_KEY
                };
                break;
        }
        return Signatures;
    };
    getSignature = async (tokenType, SignatureLevel) => {
        const Signatures = await this.detectTokenSignature(SignatureLevel);
        let signature;
        switch (tokenType) {
            case token_enum_js_1.TokenTypeEnum.REFRESH:
                signature = Signatures.refreshSignature;
                break;
            default:
                signature = Signatures.accessSignature;
                break;
        }
        return signature;
    };
    decodeToken = async ({ token, tokenType = token_enum_js_1.TokenTypeEnum.ACCESS }) => {
        const decoded = jsonwebtoken_1.default.decode(token);
        if (!decoded?.aud?.length) {
            throw new domain_exception_js_1.BadRequestException('fail to decode this token');
        }
        const [tokenApporach, signatureLevel] = decoded.aud;
        if (tokenApporach == undefined || signatureLevel == undefined) {
            throw new domain_exception_js_1.BadRequestException('invalid token  ');
        }
        if (tokenType !== tokenApporach) {
            throw new domain_exception_js_1.BadRequestException('invalid token type ');
        }
        if (decoded.jti && await this.redis.get(this.redis.revokeTokenKey({ userId: decoded.sub, jti: decoded.jti }))) {
            throw new domain_exception_js_1.UnAuthorizedException('invalid login session');
        }
        const secret = await this.getSignature(tokenApporach, signatureLevel);
        const verifiedData = await this.verify({ token, secret });
        if (!verifiedData.sub) {
            throw new domain_exception_js_1.BadRequestException('invalid token payload ');
        }
        const user = await this.userRepository.findOne({
            filter: { _id: verifiedData.sub }
        });
        if (!user) {
            throw new domain_exception_js_1.UnAuthorizedException('user not found ');
        }
        if (user.changeCredentialTime && user.changeCredentialTime?.getTime() >= (decoded.iat || 0) * 1000) {
            throw new domain_exception_js_1.UnAuthorizedException('invalid login session');
        }
        return { user, decoded };
    };
    createLoginCredentials = async (user) => {
        const { refreshSignature, accessSignature } = await this.detectTokenSignature(user.role);
        const jwtid = (0, node_crypto_1.randomUUID)();
        const access_token = await this.sign({ payload: {
                sub: user._id
            },
            secret: accessSignature,
            options: { expiresIn: 3600, audience: [token_enum_js_1.TokenTypeEnum.ACCESS, user.role], jwtid }
        });
        const refresh_token = await this.sign({ payload: {
                sub: user._id
            },
            secret: refreshSignature,
            options: { expiresIn: '1y', audience: [token_enum_js_1.TokenTypeEnum.REFRESH, user.role], jwtid }
        });
        return { access_token, refresh_token };
    };
    createRevokeToken = async ({ jti, ttl, userId }) => {
        await this.redis.set({ key: this.redis.revokeTokenKey({ userId, jti }),
            value: jti,
            ttl,
        });
        return;
    };
}
exports.TokenService = TokenService;
