import {type Response } from "express"

export const sucessResponse  = <T> ({
    res,message = 'done' ,status = 200 ,data
}
:{
    res:Response,
    message?:string,
    status?:number,
    data?:T
})=>{
    return res.status(status).json({
        message,
        status,
        data
    })
}