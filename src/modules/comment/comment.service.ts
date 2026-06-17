import { HydratedDocument, Types } from "mongoose";
import { CreateCommentBodyDto, CreateCommentParamsDto, DeleteCommentParamsDto, ReplyCommentParamsDto } from "./comment.dto.js";
import { IUser } from "../../common/interfaces/user.interface.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { redisService, RedisService } from "../../common/services/redis.service.js";
import { notificationService, NotificationService } from "../../common/services/index.js";
import { postRepository } from "../../DB/repository/post.repository.js";
import { BadRequestException, NotFoundException } from "../../common/exceptions/domain.exception.js";
import { commentRepository } from "../../DB/repository/comment.repository.js";
import { getAvilability } from "../../common/utils/post.js";
import { IComment } from "../../common/interfaces/comment.interface.js";


export class CommentService{
    private readonly  userModel:UserRepository
    private readonly postModel:postRepository
    private readonly commentModel:commentRepository
    private readonly redis:RedisService
    private readonly notification:NotificationService

    constructor(){

        this.userModel = new UserRepository()
        this.postModel = new postRepository()
        this.commentModel = new commentRepository()
        this.redis = redisService
        this.notification =  notificationService
    }

    async createComment({postId}:CreateCommentParamsDto,{content,tags,files = []}:CreateCommentBodyDto,user:HydratedDocument<IUser>):Promise<IComment> {
        
        
        const post = await this.postModel.findOne({filter:{_id:postId , $or :getAvilability(user)}})
        
        if (!post) {
            throw new NotFoundException('post not found')
        }
        
        
        
        const mentions:Types.ObjectId[] = []
        const FCM_tokens :string[]= []
        if (tags?.length) {
            const mentionedAccounts = await this.userModel.find({
                filter :{
                    _id : {$in :tags }
                }
            })
            if (mentionedAccounts.length != tags.length) {
                throw new NotFoundException('fail to find mentioned accont')
            }
            for (const tag of tags) {
                mentions.push(Types.ObjectId.createFromHexString(tag));
                (await this.redis.getFCMs((tag))).map((token)=>{
                    FCM_tokens.push(token)
                })
            }
        }
        const comment = await this.commentModel.createOne({
            data :{
                createdBy:user._id,
                content:content as string,
                attachments: files,
                postId :post._id,
                tags : mentions

            }
        }) 
        if (!comment) {
            throw new BadRequestException('fail to create comment')
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({tokens:FCM_tokens ,
                data:{
                    title:"post mention",
                    body:JSON.stringify({message:`${user.username} mentioned you in his comment`,postId:post._id,commentId:comment._id})
                }})
        }
        return comment.toJSON()
    }
    async deleteComment({postId,commentId}:DeleteCommentParamsDto,user:HydratedDocument<IUser>):Promise<string> {
        
        
        const post = await this.postModel.findOne({filter:{_id:postId , $or :getAvilability(user)}})
        
        if (!post) {
            throw new NotFoundException('post not found')
        }
        
        const comment = await this.commentModel.findOne({filter:{_id:commentId}})
        if (!comment) {
            throw new BadRequestException('fail to create comment')
        }
        const deletedComment = await this.commentModel.deleteOne({filter:{_id:comment._id ,createdBy:comment.createdBy}})
        if (!deletedComment.deletedCount) {
            throw new BadRequestException('fail to delete comment')
        }
        return `comment deleted successfull`
    }
    async replayComment({postId,commentId}:ReplyCommentParamsDto,{content,tags,files = []}:CreateCommentBodyDto,user:HydratedDocument<IUser>):Promise<IComment> {
        
        
        const post = await this.postModel.findOne({filter:{_id:postId , $or :getAvilability(user)}})
        
        if (!post) {
            throw new NotFoundException('post not found')
        }
        const comment = await this.commentModel.findOne({filter:{_id:commentId}})
        if (!comment) {
            throw new NotFoundException('comment not found')
            
        }
        
        
        const mentions:Types.ObjectId[] = []
        const FCM_tokens :string[]= []
        if (tags?.length) {
            const mentionedAccounts = await this.userModel.find({
                filter :{
                    _id : {$in :tags }
                }
            })
            if (mentionedAccounts.length != tags.length) {
                throw new NotFoundException('fail to find mentioned accont')
            }
            for (const tag of tags) {
                mentions.push(Types.ObjectId.createFromHexString(tag));
                (await this.redis.getFCMs((tag))).map((token)=>{
                    FCM_tokens.push(token)
                })
            }
        }
        const replaycomment = await this.commentModel.createOne({
            data :{
                createdBy:user._id,
                content:content as string,
                attachments: files,
                postId :post._id,
                commentId:comment._id,
                tags : mentions

            }
        }) 
        if (!replaycomment) {
            throw new BadRequestException('fail to replay comment')
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({tokens:FCM_tokens ,
                data:{
                    title:"post mention",
                    body:JSON.stringify({message:`${user.username} mentioned you in his comment`,postId:post._id,commentId:comment._id})
                }})
        }
        return replaycomment.toJSON()
    }
    // 

}

export const commentService = new CommentService()