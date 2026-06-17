import { HydratedDocument, Types } from "mongoose"
import { IUser } from "../../common/interfaces/user.interface.js"
import {ChatRepository } from "../../DB/repository/chat.repository.js"
import { toObjectId } from "../../common/utils/objectid.js"
import { NotFoundException } from "../../common/exceptions/domain.exception.js"
import { IChat } from "../../common/interfaces/chat.interface.js"
import { ChatEnum } from "../../common/enums/chat.enum.js"
import { UserRepository } from "../../DB/repository/user.repository.js"

export class ChatService {
    private chatRepository : ChatRepository
    private userReposirory :UserRepository
    constructor(){
        this.chatRepository = new ChatRepository()
        this.userReposirory = new UserRepository()
    }
    sayWhy = ()=>{
        return "Done"
    }

    async getChat(participantId:string,user:HydratedDocument<IUser>):Promise<IChat>{
        const chat = await this.chatRepository.findOneChat({
            filter:
            {participants:{$all:[user._id,toObjectId(participantId)]}},
            
    options:{lean:false,populate:[{path:'participants'}]}
    })

    if (!chat) {
        throw new NotFoundException('fail to find chat')
    }
        return chat.toJSON()
    }
    async sendMessage({content,sendTo}:{sendTo:string,content:string},user:HydratedDocument<IUser>):Promise<void>{
        let chat = await this.chatRepository.findOneAndUpdate({
            filter:{
                participants:{$all:[user._id,toObjectId(sendTo)]},
                type:ChatEnum.OVO
            },
            update :{
                $addToSet:{
                    messages:{
                        content,
                        createdBy : user._id
                    }
                }
            }
        })
        if (!chat) {
            chat = await this.chatRepository.createOne({
                data:{
                    participants:[user._id,toObjectId(sendTo)],
                    createdBy:user._id,
                    type:ChatEnum.OVO,
                    messages:[{
                        content,
                        createdBy:user._id
                    }]
                    
                }
            })
        }

    }
    async sendGroupMessage({content,groupId}:{groupId:string,content:string},user:HydratedDocument<IUser>):Promise<string>{
        let chat = await this.chatRepository.findOneAndUpdate({
            filter:{
                _id:toObjectId(groupId),
                participants:{$in:[user._id]},
                type:ChatEnum.OVM
            },
            update :{
                $addToSet:{
                    messages:{
                        content,
                        createdBy : user._id
                    }
                }
            }
        })
        if (!chat) {
            throw new NotFoundException('fail to find matching group')
        }
        return chat.roomId

    }
    // seperator **************
    async createGroup({participantsId = [],group}:{participantsId :string[]|Types.ObjectId[],group:string},user:HydratedDocument<IUser>):Promise<IChat>{
        participantsId = [...new Set(participantsId.map((participant)=>{
            return toObjectId(participant as string)
        }))]
        console.log({participantsId});
        
        const users = await this.userReposirory.find({filter:{_id:{$in:participantsId},friends:{$in:[user._id]}}})
        if (users.length != participantsId.length) {
            throw new NotFoundException('fail to find all participants')
        }
        const chattingGroup = await this.chatRepository.createOne({
            data:{
                roomId: crypto.randomUUID(),
                participants:[...participantsId,user._id],
                createdBy:user._id,
                messages:[],
                type:ChatEnum.OVM,
                group,
            }
        })
        return chattingGroup.toJSON()
    }
    async getChatGroup(groupId:string,user:HydratedDocument<IUser>):Promise<IChat>{
        const chat = await this.chatRepository.findOneChat({
            filter:
            
            {
                _id:toObjectId(groupId),
                type:ChatEnum.OVM,
                participants:{$all:[user._id]}},
            
    options:{lean:false,populate:[{path:'participants'},{path:'messages.createdBy'}]}
    })

    if (!chat) {
        throw new NotFoundException('fail to find chat')
    }
        return chat.toJSON()
    }

}
export const chatService = new ChatService()