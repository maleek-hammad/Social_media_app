import { FlattenMaps, HydratedDocument, ProjectionType, QueryFilter } from "mongoose";
import { IChat } from "../../common/interfaces/chat.interface";
import { ChatModel } from "../models/chat.model";
import { DatabaseRepository } from "./base.repository";
import { QueryOptions } from "mongoose";
import { PopulateOptions } from "mongoose";

export class ChatRepository extends DatabaseRepository <IChat> {
    constructor(){
        super(ChatModel)
    }
        async findOneChat({
            filter,
            projection,
            options
        }:{
            filter?: QueryFilter<IChat>,
            projection?: ProjectionType<IChat> | null | undefined,
            options?: QueryOptions<IChat> & {lean:false} | null | undefined
        }):Promise<HydratedDocument<IChat> | null >
        async findOneChat({
            filter,
            projection,
            options
        }:{
            filter?: QueryFilter<IChat>,
            projection?: ProjectionType<IChat> | null | undefined,
            options?: QueryOptions<IChat>  & {lean:true}  | null | undefined
        }):Promise<null | FlattenMaps<IChat>>

        async findOneChat({
            filter,
            projection,
            options
        }:{
            filter?: QueryFilter<IChat>,
            projection?: ProjectionType<IChat> | null | undefined,
            options?: QueryOptions<IChat>  | null | undefined
        }):Promise<HydratedDocument<IChat>|FlattenMaps<IChat>|null>{
            const doc =  this.model.findOne(filter,{
                messages:{$slice:[-5,5]}
            })
            if (options?.lean) doc.lean(options.lean);
            if (options?.populate) doc.populate(options.populate as PopulateOptions[]);
                return await doc.exec() 
        }
}