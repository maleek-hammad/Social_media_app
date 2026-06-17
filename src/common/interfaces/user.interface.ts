import { Types } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../enums/index";




export interface IUser{
    fristName:string;
    lastName:string;
    username?:string;
    phone?:string;
    email:string;
    password:string;
    friends:Types.ObjectId[]|IUser[];
    profilePicture:string;
    profileCoverPicture:string[];
    gender:GenderEnum;
    role:RoleEnum;
    provider:ProviderEnum,
    DOB?:Date;
    changeCredentialTime?:Date;
    confirmEmail?:Date;
    createdAt?:Date;
    updatedAt?:Date;
}