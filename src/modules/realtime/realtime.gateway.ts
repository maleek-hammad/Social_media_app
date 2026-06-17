import { Server } from "socket.io";
import { RedisService, redisService } from "../../common/services/redis.service.js";
import { TokenService } from "../../common/services/token.service.js";
import { IAuthSocket } from "../../common/types/express.type.js";
import { Server as httpServerType } from 'node:http'
import { chatGateway } from "../chat/realtime/chat.gateway.js";

export class RealtimeGateway {
    private tokenService :TokenService
    private redisService:RedisService
    private io! :Server
    constructor(){
        this.tokenService=new TokenService()
        this.redisService = redisService
        
    }

    authentication = async (socket:IAuthSocket,next:any) => {
                try {
                    

            const {user,decoded} = await this.tokenService.decodeToken({token:socket.handshake.auth.authorization})
                socket.data = {user,decoded}
                await this.redisService.addSocket(user._id,socket.id)
                next()

        } catch (error) {
            next(error)
        }
    }

    initializeIo = async( httpServer:httpServerType)=>{


    this.io = new Server(httpServer,
        {
        cors:{origin:'*'}
    }
    )
    this.io.use(this.authentication)
    this.io.on('connection',async(socket:IAuthSocket )=>{
        
        chatGateway.registerEvents(socket,this.io)
        socket.on('disconnect',async () => {
            await redisService.removeSocket(socket.data.user._id,socket.id)
            const connections = await redisService.getSockets(socket.data.user._id)
            if (connections.length < 1 ) {
                this.io.emit("offline",{userId:socket.data.user._id})
            }
        })
        
    })
    }
}

export const realtimeGateway = new RealtimeGateway()
