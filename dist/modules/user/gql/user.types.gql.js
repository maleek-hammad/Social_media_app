"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.profile = exports.OneUserType = exports.RoleGQLEnumType = exports.ProviderGQLEnumType = exports.GenderGQLEnumType = void 0;
const graphql_1 = require("graphql");
const user_enum_js_1 = require("../../../common/enums/user.enum.js");
exports.GenderGQLEnumType = new graphql_1.GraphQLEnumType({
    name: "GenderGQLEnumType",
    values: {
        Male: { value: user_enum_js_1.GenderEnum.MALE },
        Female: { value: user_enum_js_1.GenderEnum.FEMALE },
    }
});
exports.ProviderGQLEnumType = new graphql_1.GraphQLEnumType({
    name: "ProviderGQLEnumType",
    values: {
        Google: { value: user_enum_js_1.ProviderEnum.GOOGLE },
        System: { value: user_enum_js_1.ProviderEnum.SYSTEM },
    }
});
exports.RoleGQLEnumType = new graphql_1.GraphQLEnumType({
    name: "RoleGQLEnumType",
    values: {
        Admin: { value: user_enum_js_1.RoleEnum.ADMIN },
        User: { value: user_enum_js_1.RoleEnum.USER },
    }
});
exports.OneUserType = new graphql_1.GraphQLObjectType({
    name: "OneUserType",
    fields: () => ({
        id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        fristName: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        lastName: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        username: { type: graphql_1.GraphQLString },
        phone: { type: graphql_1.GraphQLString },
        email: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        password: { type: graphql_1.GraphQLString },
        profilePicture: { type: graphql_1.GraphQLString },
        profileCoverPicture: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
        DOB: { type: graphql_1.GraphQLString },
        updatedAt: { type: graphql_1.GraphQLString },
        createdAt: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        changeCredentialTime: { type: graphql_1.GraphQLString },
        confirmEmail: { type: graphql_1.GraphQLString },
        role: { type: exports.RoleGQLEnumType },
        provider: { type: exports.ProviderGQLEnumType },
        gender: { type: exports.GenderGQLEnumType },
        friends: { type: new graphql_1.GraphQLList(exports.OneUserType) }
    })
});
exports.profile = new graphql_1.GraphQLNonNull(new graphql_1.GraphQLObjectType({
    name: 'profileres',
    description: '',
    fields: {
        message: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        data: {
            type: exports.OneUserType
        }
    }
}));
