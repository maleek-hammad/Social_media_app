import { HydratedDocument, Types } from "mongoose";
import { CreatePostBodyDto, DeletePostParamsDto, ReactPostParamsDto, ReactPostQueryDto, UpdatePostBodyDto, UpdatePostParamsDto } from "./post.dto.js";
import { IUser } from "../../common/interfaces/user.interface.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { redisService, RedisService } from "../../common/services/redis.service.js";
import { notificationService, NotificationService } from "../../common/services/index.js";
import { postRepository } from "../../DB/repository/post.repository.js";
import { BadRequestException, NotFoundException } from "../../common/exceptions/domain.exception.js";
import { randomUUID } from "node:crypto";
import { IPost } from "../../common/interfaces/post.interface.js";
import { getAvilability } from "../../common/utils/post.js";
import { paginationDto } from "../../common/validation/general.validation.js";
import { IPaginate } from "../../common/interfaces/pagination.interface.js";
import { toObjectId } from "../../common/utils/objectid.js";


export class PostService{
    private readonly  userModel:UserRepository
    private readonly postModel:postRepository
    private readonly redis:RedisService
    private readonly notification:NotificationService

    constructor(){

        this.userModel = new UserRepository()
        this.postModel = new postRepository()
        this.redis = redisService
        this.notification =  notificationService
    }

    async createPost({content,avilability,tags,files = []}:CreatePostBodyDto,user:HydratedDocument<IUser>):Promise<IPost> {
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
        const folderId = randomUUID()
        const post = await this.postModel.createOne({
            data :{
                createdBy:user._id,
                content:content as string,
                attachments: files,
                avilability,
                folderId,
                tags : mentions

            }
        }) 
        if (!post) {
            throw new BadRequestException('fail to create post')
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({tokens:FCM_tokens ,
                data:{
                    title:"post mention",
                    body:JSON.stringify({message:`${user.username} mentioned you in his post`,postId:post._id})
                }})
        }
        return post.toJSON()
    }
    // 
    async deletePost({postId}:DeletePostParamsDto,user:HydratedDocument<IUser>):Promise<string> {

        const post  = await this.postModel.findOne({
        
            filter:{_id:postId,createdBy:user._id}
       
        }) 
        if (!post) {
            throw new NotFoundException('fail to find post')
        }

        const deletedPost = await this.postModel.deleteOne({filter:{_id:postId,createdBy:user._id}})

        if (!deletedPost.deletedCount) {
            throw new BadRequestException('fail to delete post')
        }
        return `post deleted sucessfully:: ${post._id}`
    }
    async updatePost({postId}:UpdatePostParamsDto,{content,avilability,tags,files = [],removeFiles=[],removeTags=[]}:UpdatePostBodyDto,user:HydratedDocument<IUser>):Promise<IPost> {

        const post  = await this.postModel.findOne({
        
            filter:{_id:postId,createdBy:user._id}
       
        }) 
        if (!post) {
            throw new NotFoundException('fail to find post')
        }
        if (!post.content && !content && !files?.length && post.attachments?.length == removeFiles.length   ) {
            throw new BadRequestException('we cannot leave empty post')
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
        // const folderId = post.folderId
        const updatedPost = await this.postModel.findOneAndUpdate({
            filter:{
                _id:postId,createdBy:user._id
            },
            update :[
                {
                    $set : {
                        content:content||post.content,
                        avilability:Number(avilability||post.avilability),
                        updatedBy:user._id,
                        files:{
                            $setUnion:[
                                {
                                    $setDifference:[
                                        '$files',
                                        removeFiles
                                    ]
                                },
                                files
                            ]
                        },
                        tags:{
                            $setUnion:[
                                {
                                    $setDifference:[
                                        '$tags',
                                        removeTags.map(ele=>{return toObjectId(ele)})
                                    ]
                                },
                                mentions
                            ]
                        },
                    }
                }
            ]
        }) 
        if (!updatedPost) {
            throw new BadRequestException('fail to update post')
        }
        if (FCM_tokens.length) {
            await this.notification.sendNotifications({tokens:FCM_tokens ,
                data:{
                    title:"post mention",
                    body:JSON.stringify({message:`${user.username} mentioned you in his post`,postId:post._id})
                }})
        }
        return updatedPost.toJSON()
    }
    // 
    async reactPost({postId}:ReactPostParamsDto,{react}:ReactPostQueryDto,user:HydratedDocument<IUser>):Promise<IPost> {
        const post = await this.postModel.findOneAndUpdate({
            filter:{
                _id:postId,
                $or:getAvilability(user)
            },
            update:{
                ...(Number(react)>0?{$addToSet:{likes:user._id}}:{$pull:{likes:user._id}})
            }
        })
        if (!post) {
            throw new NotFoundException('fail to find post')
        }
        return post.toJSON()
    }



    async  postList({search,size,page} : paginationDto,user:HydratedDocument<IUser>):Promise<IPaginate<IPost>> {

        const posts = await this.postModel.paginate({filter :{
            $or:
                getAvilability(user),
                ...(search? {content : { $regex:search,$options:'i'}}:{})
            
        
        },
        page,size,
        options:{populate:[{path:"comments",populate:[{path:'reply'}]}]}
    })
        return posts 
    }
}

export const postService = new PostService()