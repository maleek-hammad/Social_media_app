import { Server } from "socket.io";
import { IAuthSocket } from "../../../common/types/express.type.js";
import { chatEvent, ChatEvent } from "./chat.events.js";






export class ChatGateway {
    private chatEvents:ChatEvent
    constructor(){
        this.chatEvents = chatEvent
    }

    registerEvents = (socket:IAuthSocket,io:Server)=>{
            this.chatEvents.sayHi(socket)
            this.chatEvents.sendMessage(socket,io)
            this.chatEvents.sendGroupMessage(socket,io)
    }
}

export const chatGateway = new ChatGateway()