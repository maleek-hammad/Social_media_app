"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const mongoose_2 = require("mongoose");
const index_1 = require("../../common/enums/index");
const userSchema = new mongoose_1.default.Schema({
    fristName: { type: String, required: true },
    lastName: { type: String, required: true },
    phone: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: function () {
            return this.provider == index_1.ProviderEnum.SYSTEM;
        } },
    profilePicture: { type: String },
    profileCoverPicture: { type: [String] },
    gender: { type: Number, enum: index_1.GenderEnum, default: index_1.GenderEnum.MALE },
    role: { type: Number, enum: index_1.RoleEnum, default: index_1.RoleEnum.USER },
    provider: { type: Number, enum: index_1.ProviderEnum, default: index_1.ProviderEnum.SYSTEM },
    DOB: { type: Date },
    friends: [{ type: mongoose_1.Types.ObjectId, ref: "User" }],
    changeCredentialTime: { type: Date },
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
userSchema.virtual('username').set(function (value) {
    const [fristName, lastName] = (value.split(' ') || []);
    this.fristName = fristName;
    this.lastName = lastName;
}).get(function () {
    return `${this.fristName} ${this.lastName}`;
});
userSchema.pre('save', function () {
    console.log(`pre one `);
});
userSchema.pre('save', function () {
    console.log(`pre two `);
});
exports.UserModel = mongoose_1.models.User || (0, mongoose_2.model)('User', userSchema);
