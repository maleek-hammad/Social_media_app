"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileFilter = exports.fileFiledValidation = void 0;
const domain_exception_js_1 = require("../../exceptions/domain.exception.js");
exports.fileFiledValidation = {
    image: ['image/jpeg', 'image/jpg', 'image/png'],
    video: ['video/mp4']
};
const fileFilter = (validation) => {
    return function (req, file, cb) {
        console.log(file.mimetype);
        if (!validation.includes(file.mimetype)) {
            return cb(new domain_exception_js_1.BadRequestException('invalid file format'));
        }
        return cb(null, true);
    };
};
exports.fileFilter = fileFilter;
