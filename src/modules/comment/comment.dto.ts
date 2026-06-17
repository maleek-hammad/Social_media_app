import {z} from 'zod'
import { createComment, deleteComment, replyComment } from './comment.validation.js'


export type CreateCommentBodyDto = z.infer<typeof createComment.body>
export type CreateCommentParamsDto = z.infer<typeof createComment.params>
export type ReplyCommentParamsDto = z.infer<typeof replyComment.params>
export type DeleteCommentParamsDto = z.infer<typeof deleteComment.params>
