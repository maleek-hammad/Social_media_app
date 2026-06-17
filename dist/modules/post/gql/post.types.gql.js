"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactOnPost = exports.postList = exports.AvilabilityGQLEnumType = void 0;
const graphql_1 = require("graphql");
const user_types_gql_js_1 = require("../../user/gql/user.types.gql.js");
const post_enum_js_1 = require("../../../common/enums/post.enum.js");
exports.AvilabilityGQLEnumType = new graphql_1.GraphQLEnumType({
    name: "AvilabilityGQLEnumType",
    values: {
        Friends: { value: post_enum_js_1.AvilabilityEnum.FRIENDS },
        Only_Me: { value: post_enum_js_1.AvilabilityEnum.ONLY_ME },
        Puplic: { value: post_enum_js_1.AvilabilityEnum.PUPLIC },
    }
});
const OnePostType = new graphql_1.GraphQLObjectType({
    name: "OnePostType",
    fields: {
        id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        folderId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        content: { type: graphql_1.GraphQLString },
        attachments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
        likes: { type: new graphql_1.GraphQLList(user_types_gql_js_1.OneUserType) },
        tags: { type: new graphql_1.GraphQLList(user_types_gql_js_1.OneUserType) },
        createdBy: { type: new graphql_1.GraphQLNonNull(user_types_gql_js_1.OneUserType) },
        updatedBy: { type: user_types_gql_js_1.OneUserType },
        updatedAt: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        createdAt: { type: graphql_1.GraphQLString },
        deletedAt: { type: graphql_1.GraphQLString },
        restoredAt: { type: graphql_1.GraphQLString },
        avilability: { type: exports.AvilabilityGQLEnumType },
    }
});
exports.postList = new graphql_1.GraphQLObjectType({
    name: "postListRes",
    fields: {
        message: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        data: { type: new graphql_1.GraphQLObjectType({
                name: 'postPagination',
                fields: {
                    docs: { type: new graphql_1.GraphQLList(OnePostType) },
                    pages: { type: graphql_1.GraphQLInt },
                    size: { type: graphql_1.GraphQLInt },
                    currentPage: { type: graphql_1.GraphQLInt }
                }
            }) }
    }
});
exports.reactOnPost = new graphql_1.GraphQLObjectType({
    name: "reactOnPostResponse",
    fields: {
        message: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        data: { type: OnePostType }
    }
});
