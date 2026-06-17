"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authentication = void 0;
const domain_exception_1 = require("../common/exceptions/domain.exception");
const token_service_1 = require("../common/services/token.service");
const token_enum_js_1 = require("../common/enums/token.enum.js");
const authentication = (tokenType = token_enum_js_1.TokenTypeEnum.ACCESS) => {
    return async (req, res, next) => {
        const tokenService = new token_service_1.TokenService();
        const [key, credentials] = req.headers?.authorization?.split(" ") || [];
        if (!key || !credentials) {
            throw new domain_exception_1.UnAuthorizedException("Missing auth");
        }
        switch (key) {
            case "basic":
                break;
            default:
                const { decoded, user } = await tokenService.decodeToken({
                    token: credentials,
                    tokenType,
                });
                req.user = user;
                req.decoded = decoded;
                break;
        }
        next();
    };
};
exports.authentication = authentication;
