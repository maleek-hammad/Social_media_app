"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const config_js_1 = require("../config/config.js");
const connectDB = async () => {
    try {
        await (0, mongoose_1.connect)(config_js_1.DB_URI);
        console.log(`DB connected sucessfully 😁`);
    }
    catch (error) {
        console.log(`DB fail to connect 🤷‍♀️::${error}`);
    }
};
exports.default = connectDB;
