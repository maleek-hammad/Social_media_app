"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sucessResponse = void 0;
const sucessResponse = ({ res, message = 'done', status = 200, data }) => {
    return res.status(status).json({
        message,
        status,
        data
    });
};
exports.sucessResponse = sucessResponse;
