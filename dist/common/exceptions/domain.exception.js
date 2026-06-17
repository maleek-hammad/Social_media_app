"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForbiddenException = exports.UnAuthorizedException = exports.NotFoundException = exports.ConflictException = exports.BadRequestException = exports.MapGraphQlError = void 0;
const graphql_1 = require("graphql");
const app_exception_1 = require("./app.exception");
const MapGraphQlError = (error) => {
    throw new graphql_1.GraphQLError(error.message || 'internal servar error', {
        extensions: {
            statusCode: error.statusCode || 500,
            cause: error.cause
        }
    });
};
exports.MapGraphQlError = MapGraphQlError;
class BadRequestException extends app_exception_1.ApplicationException {
    constructor(messge = 'Bad Request', cause) {
        super(messge, 400, cause);
    }
}
exports.BadRequestException = BadRequestException;
class ConflictException extends app_exception_1.ApplicationException {
    constructor(messge = 'Conflict', cause) {
        super(messge, 409, cause);
    }
}
exports.ConflictException = ConflictException;
class NotFoundException extends app_exception_1.ApplicationException {
    constructor(messge = 'NotFound', cause) {
        super(messge, 404, cause);
    }
}
exports.NotFoundException = NotFoundException;
class UnAuthorizedException extends app_exception_1.ApplicationException {
    constructor(messge = 'UnAuthorized', cause) {
        super(messge, 401, cause);
    }
}
exports.UnAuthorizedException = UnAuthorizedException;
class ForbiddenException extends app_exception_1.ApplicationException {
    constructor(messge = 'Forbidden', cause) {
        super(messge, 403, cause);
    }
}
exports.ForbiddenException = ForbiddenException;
