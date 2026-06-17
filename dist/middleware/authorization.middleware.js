"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GQLAuthorization = exports.authorization = void 0;
const domain_exception_1 = require("../common/exceptions/domain.exception");
const authorization = (accessRoles) => {
    return async (req, res, next) => {
        if (!accessRoles.includes) {
            throw new domain_exception_1.ForbiddenException('not authroized account');
        }
        next();
    };
};
exports.authorization = authorization;
const GQLAuthorization = async (accessRoles, user) => {
    if (!accessRoles.includes(user.role)) {
        throw (0, domain_exception_1.MapGraphQlError)(new domain_exception_1.ForbiddenException('not authroized account '));
    }
    return true;
};
exports.GQLAuthorization = GQLAuthorization;
