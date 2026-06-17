import mongoose, {  models, Types } from "mongoose";
import { model } from "mongoose";
import { IUser } from "../../common/interfaces/index";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/index";




const userSchema = new mongoose.Schema <IUser>({
    fristName:{type:String,required:true},
    lastName:{type:String,required:true},
    phone:{type:String},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:function(this){
        return this.provider == ProviderEnum.SYSTEM
    } },
    profilePicture:{type:String },
    profileCoverPicture:{type:[String]},
    gender:{type:Number,enum:GenderEnum,default:GenderEnum.MALE},
    role:{type:Number,enum:RoleEnum,default:RoleEnum.USER},
    provider:{type:Number,enum:ProviderEnum,default:ProviderEnum.SYSTEM},
    DOB:{type:Date},
    friends:[{type:Types.ObjectId,ref:"User"}],
    changeCredentialTime:{type:Date},
},{
    timestamps:true,
    strict:true,
    strictQuery:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})
userSchema.virtual('username').set(function(this,value:string){
    const [fristName,lastName] = (value.split(' ') || []) 
    this.fristName = fristName as string
    this.lastName = lastName as string
}).get(function(){
    return `${this.fristName} ${this.lastName}`
})


userSchema.pre('save',function(){
    console.log(`pre one `);
    
})
userSchema.pre('save',function(){
    console.log(`pre two `);
    
})



export const UserModel = models.User||model<IUser>('User',userSchema)