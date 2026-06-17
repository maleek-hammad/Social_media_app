"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const index_1 = require("./modules/index");
const error_middleware_1 = require("./middleware/error.middleware");
const config_1 = require("./config/config");
const connection_db_1 = __importDefault(require("./DB/connection.db"));
const redis_service_1 = require("./common/services/redis.service");
const cors_1 = __importDefault(require("cors"));
const express_2 = require("graphql-http/lib/use/express");
const auth_middleware_js_1 = require("./middleware/auth.middleware.js");
const index_js_1 = require("./modules/chat/index.js");
const bootstrab = async () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)(), express_1.default.json());
    app.all('/graphql', (0, auth_middleware_js_1.authentication)(), (0, express_2.createHandler)({ schema: index_1.schema, context: (req) => ({ user: req.raw.user, decoded: req.raw.decoded }) }));
    app.get('/', (req, res, next) => {
        res.status(200).json({ message: "hello malek you can do it " });
    });
    app.use('/auth', index_1.authRouter);
    app.use('/user', index_1.userRouter);
    app.use('/post', index_1.postRouter);
    app.use('/chat', index_js_1.chatRouter);
    app.use(error_middleware_1.globalErrorHandler);
    app.get('/*dummy', (req, res, next) => {
        res.status(404).json({ message: "invalid application routing " });
    });
    await (0, connection_db_1.default)();
    await redis_service_1.redisService.connect();
    const httpServer = app.listen(config_1.PORT, () => {
        console.log(`app running sucessfully on porrt ${config_1.PORT}`);
    });
    await index_1.realtimeGateway.initializeIo(httpServer);
    console.log('app bootstrab run sucessfully 👀');
};
exports.default = bootstrab;
