"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatRepository = void 0;
const chat_model_1 = require("../models/chat.model");
const base_repository_1 = require("./base.repository");
class ChatRepository extends base_repository_1.DatabaseRepository {
    constructor() {
        super(chat_model_1.ChatModel);
    }
    async findOneChat({ filter, projection, options }) {
        const doc = this.model.findOne(filter, {
            messages: { $slice: [-5, 5] }
        });
        if (options?.lean)
            doc.lean(options.lean);
        if (options?.populate)
            doc.populate(options.populate);
        return await doc.exec();
    }
}
exports.ChatRepository = ChatRepository;
