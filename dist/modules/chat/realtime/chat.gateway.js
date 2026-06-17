"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatGateway = exports.ChatGateway = void 0;
const chat_events_js_1 = require("./chat.events.js");
class ChatGateway {
    chatEvents;
    constructor() {
        this.chatEvents = chat_events_js_1.chatEvent;
    }
    registerEvents = (socket, io) => {
        this.chatEvents.sayHi(socket);
        this.chatEvents.sendMessage(socket, io);
        this.chatEvents.sendGroupMessage(socket, io);
    };
}
exports.ChatGateway = ChatGateway;
exports.chatGateway = new ChatGateway();
