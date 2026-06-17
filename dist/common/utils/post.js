"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAvilability = void 0;
const post_enum_js_1 = require("../enums/post.enum.js");
const getAvilability = (user) => {
    return [{ avilability: post_enum_js_1.AvilabilityEnum.PUPLIC },
        { avilability: post_enum_js_1.AvilabilityEnum.ONLY_ME, createdBy: user._id },
        { avilability: post_enum_js_1.AvilabilityEnum.FRIENDS, createdBy: { $in: [user._id, ...(user.friends || [])] } },
        { tags: { $in: [user._id] } },
    ];
};
exports.getAvilability = getAvilability;
