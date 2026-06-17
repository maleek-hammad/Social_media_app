import mongoose, {  models, Types } from "mongoose";
import { model } from "mongoose";
import { IChat, IMessage } from "../../common/interfaces/index";
import {  ChatEnum } from "../../common/enums/index";


const messageSchema = new mongoose.Schema <IMessage>({
    content:{type:String,required:function(this){
        return !this.attachments?.length 
    }},
    attachments:{type:[String]},
    likes:[{type:Types.ObjectId,ref:"User"}],
    tags:[{type:Types.ObjectId,ref:"User"}],
    createdBy:{type:Types.ObjectId,ref:"User",required:true},
    deletedAt:{type:Date},
    restoredAt:{type:Date},
},{
    timestamps:true,
    strict:true,
    strictQuery:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

const ChatSchema = new mongoose.Schema <IChat>({
    
    
    participants:[{type:Types.ObjectId,ref:"User",required:true}],
    type:{type:String,enum:ChatEnum,default:ChatEnum.OVO},
    // ovm (group)
    
    group:{type:String , required:function(this){
        return this.type == ChatEnum.OVM
    }},
    roomId:{type:String , required:function(this){
        return this.type == ChatEnum.OVM
    }},
    group_image:{type:String},
    messages:{type:[messageSchema],required:true},
    createdBy:{type:Types.ObjectId,ref:"User",required:true},
    deletedAt:{type:Date},
    restoredAt:{type:Date},

    

},{
    timestamps:true,
    strict:true,
    strictQuery:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})




export const ChatModel = models.Chat||model<IChat>('chat',ChatSchema)