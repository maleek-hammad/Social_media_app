"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocketValidation = exports.GQLValidation = exports.validation = void 0;
const domain_exception_1 = require("../common/exceptions/domain.exception");
const validation = (schema) => {
    return (req, res, next) => {
        const issues = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            if (req.files) {
                console.log(req.files);
                req.body.files = req.files;
            }
            if (req.file) {
                req.body.file = req.file;
            }
            const validationResult = schema[key].safeParse(req[key]);
            if (!validationResult.success) {
                const error = validationResult.error;
                issues.push({ key, issues: error.issues.map((issue) => { return { path: issue.path, message: issue.message }; }) });
            }
            if (issues.length) {
                throw new domain_exception_1.BadRequestException('validation error', { issues });
            }
        }
        next();
    };
};
exports.validation = validation;
const GQLValidation = async (schema, args) => {
    const validationResult = schema.safeParse(args);
    if (!validationResult.success) {
        throw (0, domain_exception_1.MapGraphQlError)(new domain_exception_1.BadRequestException('valifatio error', {
            issues: validationResult.error.issues.map((issue) => { return { Path: issue.path, message: issue.message }; })
        }));
    }
    return true;
};
exports.GQLValidation = GQLValidation;
const SocketValidation = async (schema, args) => {
    const validationResult = schema.safeParse(args);
    if (!validationResult.success) {
        throw new domain_exception_1.BadRequestException('validayion error', {
            issues: validationResult.error.issues.map((issue) => { return { Path: issue.path, message: issue.message }; })
        });
    }
    return true;
};
exports.SocketValidation = SocketValidation;
