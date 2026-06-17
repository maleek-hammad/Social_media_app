import mongoose, {  models, Types } from "mongoose";
import { model } from "mongoose";
import { IPost } from "../../common/interfaces/index";
import { AvilabilityEnum } from "../../common/enums/index";




const postSchema = new mongoose.Schema <IPost>({
    folderId:{type:String,required:true},
    content:{type:String,required:function(this){
        return !this.attachments?.length
    }},
    attachments:{type:[String]},
    avilability:{type:Number,enum:AvilabilityEnum,default:AvilabilityEnum.PUPLIC},
    likes:[{type:Types.ObjectId,ref:"User"}],
    tags:[{type:Types.ObjectId,ref:"User"}],
    createdBy:{type:Types.ObjectId,ref:"User",required:true},
    updatedBy:{type:Types.ObjectId,ref:"User"},
    deletedAt:{type:Date},
    restoredAt:{type:Date},
},{
    timestamps:true,
    strict:true,
    strictQuery:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

postSchema.virtual('posts',{
    localField:"_id",
    foreignField:"postId",
    ref:"Comment"
})



export const PostModel = models.Post||model<IPost>('Post',postSchema)