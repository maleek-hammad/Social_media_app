import { IPost } from "../../common/interfaces/post.interface";
import { PostModel } from "../models/post.model";
import { DatabaseRepository } from "./base.repository";

export class postRepository extends DatabaseRepository <IPost> {
    constructor(){
        super(PostModel)
    }
}