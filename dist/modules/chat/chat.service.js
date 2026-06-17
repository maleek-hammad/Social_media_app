"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatService = exports.ChatService = void 0;
const chat_repository_js_1 = require("../../DB/repository/chat.repository.js");
const objectid_js_1 = require("../../common/utils/objectid.js");
const domain_exception_js_1 = require("../../common/exceptions/domain.exception.js");
const chat_enum_js_1 = require("../../common/enums/chat.enum.js");
const user_repository_js_1 = require("../../DB/repository/user.repository.js");
class ChatService {
    chatRepository;
    userReposirory;
    constructor() {
        this.chatRepository = new chat_repository_js_1.ChatRepository();
        this.userReposirory = new user_repository_js_1.UserRepository();
    }
    sayWhy = () => {
        return "Done";
    };
    async getChat(participantId, user) {
        const chat = await this.chatRepository.findOneChat({
            filter: { participants: { $all: [user._id, (0, objectid_js_1.toObjectId)(participantId)] } },
            options: { lean: false, populate: [{ path: 'participants' }] }
        });
        if (!chat) {
            throw new domain_exception_js_1.NotFoundException('fail to find chat');
        }
        return chat.toJSON();
    }
    async sendMessage({ content, sendTo }, user) {
        let chat = await this.chatRepository.findOneAndUpdate({
            filter: {
                participants: { $all: [user._id, (0, objectid_js_1.toObjectId)(sendTo)] },
                type: chat_enum_js_1.ChatEnum.OVO
            },
            update: {
                $addToSet: {
                    messages: {
                        content,
                        createdBy: user._id
                    }
                }
            }
        });
        if (!chat) {
            chat = await this.chatRepository.createOne({
                data: {
                    participants: [user._id, (0, objectid_js_1.toObjectId)(sendTo)],
                    createdBy: user._id,
                    type: chat_enum_js_1.ChatEnum.OVO,
                    messages: [{
                            content,
                            createdBy: user._id
                        }]
                }
            });
        }
    }
    async sendGroupMessage({ content, groupId }, user) {
        let chat = await this.chatRepository.findOneAndUpdate({
            filter: {
                _id: (0, objectid_js_1.toObjectId)(groupId),
                participants: { $in: [user._id] },
                type: chat_enum_js_1.ChatEnum.OVM
            },
            update: {
                $addToSet: {
                    messages: {
                        content,
                        createdBy: user._id
                    }
                }
            }
        });
        if (!chat) {
            throw new domain_exception_js_1.NotFoundException('fail to find matching group');
        }
        return chat.roomId;
    }
    async createGroup({ participantsId = [], group }, user) {
        participantsId = [...new Set(participantsId.map((participant) => {
                return (0, objectid_js_1.toObjectId)(participant);
            }))];
        console.log({ participantsId });
        const users = await this.userReposirory.find({ filter: { _id: { $in: participantsId }, friends: { $in: [user._id] } } });
        if (users.length != participantsId.length) {
            throw new domain_exception_js_1.NotFoundException('fail to find all participants');
        }
        const chattingGroup = await this.chatRepository.createOne({
            data: {
                roomId: crypto.randomUUID(),
                participants: [...participantsId, user._id],
                createdBy: user._id,
                messages: [],
                type: chat_enum_js_1.ChatEnum.OVM,
                group,
            }
        });
        return chattingGroup.toJSON();
    }
    async getChatGroup(groupId, user) {
        const chat = await this.chatRepository.findOneChat({
            filter: {
                _id: (0, objectid_js_1.toObjectId)(groupId),
                type: chat_enum_js_1.ChatEnum.OVM,
                participants: { $all: [user._id] }
            },
            options: { lean: false, populate: [{ path: 'participants' }, { path: 'messages.createdBy' }] }
        });
        if (!chat) {
            throw new domain_exception_js_1.NotFoundException('fail to find chat');
        }
        return chat.toJSON();
    }
}
exports.ChatService = ChatService;
exports.chatService = new ChatService();
