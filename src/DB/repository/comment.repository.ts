import { IComment } from "../../common/interfaces/comment.interface";
import { CommentModel } from "../models/comment.model";
import { DatabaseRepository } from "./base.repository";

export class commentRepository extends DatabaseRepository <IComment> {
    constructor(){
        super(CommentModel)
    }
}