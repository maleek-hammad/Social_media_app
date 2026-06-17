"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = require("../../../config/config");
const domain_exception_js_1 = require("../../exceptions/domain.exception.js");
const sendEmail = async ({ to, cc, bcc, subject, html, attachments = [] }) => {
    if (!to && !cc && !bcc) {
        throw new domain_exception_js_1.BadRequestException('invalid recipient');
    }
    if (!html?.length && !attachments?.length) {
        throw new domain_exception_js_1.BadRequestException('invalid recipient');
    }
    const transporter = nodemailer_1.default.createTransport({
        service: 'gmail',
        auth: {
            user: config_1.EMAIL_APP,
            pass: config_1.EMAIL_App_PASSWORD,
        },
    });
    const info = await transporter.sendMail({
        from: `SARAHA_APP${config_1.EMAIL_APP}`,
        to,
        cc,
        bcc,
        subject,
        html,
        attachments,
    });
    console.log(info);
};
exports.sendEmail = sendEmail;
