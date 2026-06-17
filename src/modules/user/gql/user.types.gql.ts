import { GraphQLEnumType, GraphQLID, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../../common/enums/user.enum.js";

export const GenderGQLEnumType = new GraphQLEnumType({
    name:"GenderGQLEnumType",
    values:{
        Male:{value:GenderEnum.MALE},
        Female:{value:GenderEnum.FEMALE},
    }
})

export const ProviderGQLEnumType = new GraphQLEnumType({
    name:"ProviderGQLEnumType",
    values:{
        Google:{value:ProviderEnum.GOOGLE},
        System:{value:ProviderEnum.SYSTEM},
    }
})
export const RoleGQLEnumType = new GraphQLEnumType({
    name:"RoleGQLEnumType",
    values:{
        Admin:{value:RoleEnum.ADMIN},
        User:{value:RoleEnum.USER},
    }
})

export const OneUserType : GraphQLObjectType = new GraphQLObjectType({
                name:"OneUserType",
                fields:()=>({
                    id:{type :new GraphQLNonNull(GraphQLID)},
                        fristName:{type:new GraphQLNonNull(GraphQLString)},
                        lastName:{type:new GraphQLNonNull(GraphQLString)},
                        username:{type:GraphQLString},
                        phone:{type:GraphQLString},
                        email:{type:new GraphQLNonNull(GraphQLString)},
                        password:{type:GraphQLString},
                        profilePicture:{type:GraphQLString},
                        profileCoverPicture:{type:new GraphQLList(GraphQLString)},
                        DOB:{type:GraphQLString},
                        updatedAt:{type:GraphQLString},
                        createdAt:{type:new GraphQLNonNull(GraphQLString)},
                        changeCredentialTime:{type:GraphQLString},
                        confirmEmail:{type:GraphQLString},
                        role:{type:RoleGQLEnumType},
                        provider:{type:ProviderGQLEnumType},
                        gender:{type:GenderGQLEnumType},
                        friends:{type:new GraphQLList(OneUserType)}

                })
            })


export const profile = new GraphQLNonNull(new GraphQLObjectType({
    name:'profileres',
    description:'',
    fields:{
        message:{type:new GraphQLNonNull(GraphQLString)},
        data:{
            type:OneUserType}
    }
}))











