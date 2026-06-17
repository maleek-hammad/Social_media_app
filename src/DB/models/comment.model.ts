import mongoose, {  models, Types } from "mongoose";
import { model } from "mongoose";
import { IComment } from "../../common/interfaces/index";




const commentSchema = new mongoose.Schema <IComment>({
    content:{type:String,required:function(this){
        return !this.attachments?.length
    }},
    attachments:{type:[String]},
    likes:[{type:Types.ObjectId,ref:"User"}],
    tags:[{type:Types.ObjectId,ref:"User"}],
    postId:[{type:Types.ObjectId,ref:"Post",required : true}],
    commentId:[{type:Types.ObjectId,ref:"Comment"}],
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

commentSchema.virtual("reply",{
    localField:"_id",
    foreignField:'commentId',
    ref:'Comment'
})



export const CommentModel = models.Comment||model<IComment>('Comment',commentSchema)
