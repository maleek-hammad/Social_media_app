import { GraphQLEnumType, GraphQLID, GraphQLInt, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { OneUserType } from "../../user/gql/user.types.gql.js";
import { AvilabilityEnum } from "../../../common/enums/post.enum.js";

export const AvilabilityGQLEnumType = new GraphQLEnumType({
    name:"AvilabilityGQLEnumType",
    values:{
        Friends:{value:AvilabilityEnum.FRIENDS},
        Only_Me:{value:AvilabilityEnum.ONLY_ME},
        Puplic:{value:AvilabilityEnum.PUPLIC},
    }
})

const OnePostType = new GraphQLObjectType({
    name:"OnePostType",
    fields :{
        id:{type:new GraphQLNonNull(GraphQLID)},
            folderId:{type:new GraphQLNonNull(GraphQLString)},
            content:{type:GraphQLString},
            attachments:{type:new GraphQLList(GraphQLString)},
        
            likes:{type :new GraphQLList(OneUserType)},
            tags:{type :new GraphQLList(OneUserType)},
            
            
            createdBy:{type:new GraphQLNonNull(OneUserType)},
            updatedBy:{type:OneUserType},
            
            
            updatedAt:{type:new GraphQLNonNull(GraphQLString)},
            createdAt:{type:GraphQLString},
            deletedAt:{type:GraphQLString},
            restoredAt:{type:GraphQLString},
            avilability:{type:AvilabilityGQLEnumType},
    }
})



export const postList = new GraphQLObjectType({
    name:"postListRes",
    fields:{
        message:{type:new GraphQLNonNull(GraphQLString)},
        data:{type:new GraphQLObjectType({
            name:'postPagination',
            fields:{
                docs:{type :new GraphQLList(OnePostType)},
                    pages:{type:GraphQLInt},
                    size:{type:GraphQLInt},
                    currentPage:{type:GraphQLInt}
            }
        })}
    }
})

export const reactOnPost = new GraphQLObjectType({
    name:"reactOnPostResponse",
    fields:{
            message:{type:new GraphQLNonNull(GraphQLString)},
            data:{type:OnePostType}
        }
})