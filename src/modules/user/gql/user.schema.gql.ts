import { GraphQLBoolean, GraphQLString } from "graphql"
import * as UserGQLTypes from './user.types.gql'
import * as UserGQLArgs from './user.args.gql'
import { userResolver, UserResolver } from "./user.resolver.js"

export class UserGQLSchema  {
    private userResolver :UserResolver
    constructor(){
        this.userResolver = userResolver
    }

registerQuery(){
return {
        profile:{
        type:UserGQLTypes.profile,
        args:UserGQLArgs.profile,
            resolve:this.userResolver.profile
        },
        sayHi2:{
        type:GraphQLString,
        args:{
            malek:{type:GraphQLBoolean,description:"none"}
        },
            resolve: (args:any)=>{
                return 'hi2'
            }
        },

}
};

registerMutatiom(){
return {
        sayHim:{
        type:GraphQLString,
        args:{
            malek:{type:GraphQLBoolean,description:"none"}
        },
            resolve: (args:any)=>{
                return 'him'
            }
        },
        sayHim2:{
        type:GraphQLString,
        args:{
            malek:{type:GraphQLBoolean,description:"none"}
        },
            resolve: (args:any)=>{
                return 'him2'
            }
        },

}
}
}

export const userGQLSchema = new UserGQLSchema