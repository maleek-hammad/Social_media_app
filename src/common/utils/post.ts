import { HydratedDocument } from "mongoose"
import { IUser } from "../interfaces/user.interface.js"
import { AvilabilityEnum } from "../enums/post.enum.js"

export const getAvilability = (user:HydratedDocument<IUser>)=>{
    return [{avilability:AvilabilityEnum.PUPLIC},
                {avilability:AvilabilityEnum.ONLY_ME,createdBy:user._id},
                {avilability:AvilabilityEnum.FRIENDS, createdBy :{$in:[user._id,...(user.friends || [])]}},
                {tags:{$in:[user._id]}},
]
}