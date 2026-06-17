"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDecryption = exports.generateEncryption = void 0;
const node_crypto_1 = __importDefault(require("node:crypto"));
const config_1 = require("../../../config/config");
const domain_exception_1 = require("../../exceptions/domain.exception");
const algorithm = 'aes-256-cbc';
const generateEncryption = async (plainText) => {
    const iv = node_crypto_1.default.randomBytes(config_1.IV_LENGTH);
    const cipherIv = node_crypto_1.default.createCipheriv(algorithm, config_1.ENC_SECRET_KEY, iv);
    let ciphertext = cipherIv.update(plainText, "utf-8", 'hex');
    ciphertext += cipherIv.final('hex');
    return `${iv.toString('hex')}:${ciphertext}`;
};
exports.generateEncryption = generateEncryption;
const generateDecryption = async (ciphertext) => {
    const [iv, encryptedData] = ciphertext.split(':') || [];
    if (!iv || !encryptedData) {
        throw new domain_exception_1.BadRequestException('invalid encryption parts');
    }
    const ivBinary = Buffer.from(iv, 'hex');
    let decipherIV = node_crypto_1.default.createDecipheriv(algorithm, config_1.ENC_SECRET_KEY, ivBinary);
    let plainText = decipherIV.update(encryptedData, 'hex', 'utf-8');
    plainText += decipherIV.final('utf-8');
    return plainText;
};
exports.generateDecryption = generateDecryption;
