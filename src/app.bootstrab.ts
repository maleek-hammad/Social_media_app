import express from 'express'
import { authRouter, postRouter, realtimeGateway, schema, userRouter } from './modules/index'
import { globalErrorHandler } from './middleware/error.middleware'
import { PORT } from './config/config'
import connectDB from './DB/connection.db'
import { redisService } from './common/services/redis.service'
import cors from 'cors'

import { createHandler } from 'graphql-http/lib/use/express'
import { authentication } from './middleware/auth.middleware.js'
import { Server as httpServerType } from 'node:http'
import { chatRouter } from './modules/chat/index.js'

// import { notificationService } from './common/services/notification.service'

const bootstrab = async():Promise<void>=>{
    const app:express.Express = express()
    app.use(cors(),express.json())

    app.all('/graphql',authentication(),createHandler({schema:schema,context:(req)=>({user:req.raw.user,decoded:req.raw.decoded})}))
    app.get('/',(req:express.Request,res:express.Response,next:express.NextFunction)=>{
        res.status(200).json({message:"hello malek you can do it "})
    })
    // app.post('/send-notification',async(req:express.Request,res:express.Response,next:express.NextFunction):Promise<Express.Response>=>{
    //     console.log({token:req.body.token});
    //     await notificationService.sendNotification({
    //         token:req.body.token,
    //         data:{
    //             title:'frist notification',
    //             body:'hello malek nice to meet you'
    //         }
    //     })
    //     return res.status(200).json({message:"hello malek you can do it "})
    // })
    // application routing
    app.use('/auth',authRouter)
    app.use('/user',userRouter)
    app.use('/post',postRouter)
    app.use('/chat',chatRouter)
    // application Handler Error
    app.use(globalErrorHandler)
    app.get('/*dummy',(req:express.Request,res:express.Response,next:express.NextFunction)=>{
        res.status(404).json({message:"invalid application routing "})
    })

    // connect with mongoose
    await connectDB()
    // connect with redis
    await redisService.connect()
        const httpServer:httpServerType = app.listen(PORT,()=>{
        console.log(`app running sucessfully on porrt ${PORT}` );
        
    })
    await realtimeGateway.initializeIo(httpServer)
    console.log('app bootstrab run sucessfully 👀');
    
}
export default bootstrab