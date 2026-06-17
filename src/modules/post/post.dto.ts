import {z} from 'zod'
import { createPost, deletePost, reactPost, reactPostGQL, updatePost } from './post.validation.js'


export type CreatePostBodyDto = z.infer<typeof createPost.body>
export type ReactPostParamsDto = z.infer<typeof reactPost.params>
export type ReactPostQueryDto = z.infer<typeof reactPost.query>


export type UpdatePostBodyDto = z.infer<typeof updatePost.body>
export type UpdatePostParamsDto = z.infer<typeof updatePost.params>

export type DeletePostParamsDto = z.infer<typeof deletePost.params>

export type ReactPostArgsDto = z.infer<typeof reactPostGQL>