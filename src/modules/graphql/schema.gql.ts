import { GraphQLObjectType, GraphQLSchema} from 'graphql'
import { userGQLSchema } from '../user/index.js'
import { postGQLSchema } from '../post/index.js'

const  query = new GraphQLObjectType({
            name:'fristSchema',
            description:'this is my frist schema ',
            fields:{
                ...userGQLSchema.registerQuery(),
                ...postGQLSchema.registerQuery()
            }
        })
        const  mutation = new GraphQLObjectType({
            name:'fristSchema2',
            description:'this is my frist schema ',
            fields:{
                ...userGQLSchema.registerQuery(),
                ...postGQLSchema.registerMutation()
            }
        })

    export const schema = new GraphQLSchema({query,mutation})