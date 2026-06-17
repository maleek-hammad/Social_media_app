import { Server } from "socket.io";
import { redisService, RedisService } from "../../../common/services/redis.service.js";
import { IAuthSocket } from "../../../common/types/express.type.js";
import { SocketValidation } from "../../../middleware/validation.middleware.js";
import { chatService, ChatService } from "../chat.service.js";
import * as validators from '../chat.validation.js'
export class ChatEvent {
    private chatService:ChatService
    private  redisService:RedisService
    constructor(){
        this.chatService = chatService
        this.redisService = redisService
    }
    sayHi =  (socket:IAuthSocket) => {
                socket.on('sayHi',async(data:{name:string},callback)=>{
                    try {
                        await SocketValidation<{name:string}>(validators.sayHi,data)
                        console.log({data});
                        const result = this.chatService.sayWhy()
                        socket.emit('sayHi',result)
                        callback('ورجعيني لحلاوه البدايات senior 2026')
                        
                    } catch (error) {
                        socket.emit('custom_error',error )
                    }
                })

    }
    sendMessage = (socket:IAuthSocket,io:Server)=>{
        return socket.on('sendMessage',async({content,sendTo}:{sendTo:string,content:string})=>{
            try {
                console.log({content,sendTo});
                await chatService.sendMessage({content,sendTo},socket.data.user)
                io.to(await this.redisService.getSockets(socket.data.user._id)).emit('successMessage',{content,sendTo})
                const reciverSocketId = await this.redisService.getSockets(sendTo)
                if (reciverSocketId) {
                    
                    socket.to(reciverSocketId).emit('newMessage',{content,from:socket.data.user})
                }
            } catch (error) {
                console.log(error)
                socket.emit('custom_error',error)
            }
        })
    }
    sendGroupMessage = (socket:IAuthSocket,io:Server)=>{
        return socket.on('sendGroupMessage',async({content,groupId}:{groupId:string,content:string})=>{
            try {
                const roomId = await chatService.sendGroupMessage({content,groupId},socket.data.user)
                io.to(await this.redisService.getSockets(socket.data.user._id)).emit('successMessage',{content,groupId})
                    socket.to(roomId).emit('newMessage',{content,groupId})
                
            } catch (error) {
                console.log(error)
                socket.emit('custom_error',error)
            }
        })
    }
    join_room = (socket:IAuthSocket,io:Server)=>{
        return socket.on('join_room',async({roomId}:{roomId:string})=>{
            try {
                socket.join(roomId)
            } catch (error) {
                console.log(error)
                socket.emit('custom_error',error)
            }
        })
    }
}
export const chatEvent = new ChatEvent()