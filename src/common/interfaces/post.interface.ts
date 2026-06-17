import { Types } from "mongoose";
import { IUser } from "./user.interface.js";
import { AvilabilityEnum } from "../enums/post.enum.js";




export interface IPost{
    folderId:string,
    content?:string,
    attachments?:string[],

    likes?:Types.ObjectId[] | IUser[],
    tags?:Types.ObjectId[] | IUser[],
    avilability:AvilabilityEnum,
    
    
    createdBy:Types.ObjectId | IUser,
    updatedBy?:Types.ObjectId | IUser,


    createdAt:Date,
    updatedAt?:Date,
    deletedAt?:Date,
    restoredAt?:Date
}

