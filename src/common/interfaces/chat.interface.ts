import { Types } from "mongoose";
import { IUser } from "./user.interface.js";
import { ChatEnum } from "../enums/chat.enum.js";



export interface IMessage{
    
    content?:string,
    attachments?:string[],
    createdBy:Types.ObjectId | IUser,

    likes?:Types.ObjectId[] | IUser[],
    tags?:Types.ObjectId[] | IUser[],
    
    createdAt:Date,
    updatedAt?:Date,
    deletedAt?:Date,
    restoredAt?:Date
    
    
}

export interface IChat{
    
    participants:Types.ObjectId[] | IUser[],
    createdBy:Types.ObjectId | IUser,
    messages:IMessage[],
    type:ChatEnum
    // ovm (group)

    group:string,
    group_image:string,
    roomId:string,

    
    
    updatedBy?:Types.ObjectId | IUser,

    createdAt:Date,
    updatedAt?:Date,
    deletedAt?:Date,
    restoredAt?:Date
}

