"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.realtimeGateway = exports.RealtimeGateway = void 0;
const socket_io_1 = require("socket.io");
const redis_service_js_1 = require("../../common/services/redis.service.js");
const token_service_js_1 = require("../../common/services/token.service.js");
const chat_gateway_js_1 = require("../chat/realtime/chat.gateway.js");
class RealtimeGateway {
    tokenService;
    redisService;
    io;
    constructor() {
        this.tokenService = new token_service_js_1.TokenService();
        this.redisService = redis_service_js_1.redisService;
    }
    authentication = async (socket, next) => {
        try {
            const { user, decoded } = await this.tokenService.decodeToken({ token: socket.handshake.auth.authorization });
            socket.data = { user, decoded };
            await this.redisService.addSocket(user._id, socket.id);
            next();
        }
        catch (error) {
            next(error);
        }
    };
    initializeIo = async (httpServer) => {
        this.io = new socket_io_1.Server(httpServer, {
            cors: { origin: '*' }
        });
        this.io.use(this.authentication);
        this.io.on('connection', async (socket) => {
            chat_gateway_js_1.chatGateway.registerEvents(socket, this.io);
            socket.on('disconnect', async () => {
                await redis_service_js_1.redisService.removeSocket(socket.data.user._id, socket.id);
                const connections = await redis_service_js_1.redisService.getSockets(socket.data.user._id);
                if (connections.length < 1) {
                    this.io.emit("offline", { userId: socket.data.user._id });
                }
            });
        });
    };
}
exports.RealtimeGateway = RealtimeGateway;
exports.realtimeGateway = new RealtimeGateway();
