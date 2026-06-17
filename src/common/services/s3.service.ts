// import { ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
// import { AWS_ACCESS_KET_ID, AWS_BUCKET_NAME, AWS_REGION, AWS_SECRET_ACCESS_KET_ID } from "../../config/config";
// import { randomUUID } from "node:crypto";
// import { BadRequestException } from "../exceptions/domain.exception.js";

// export class S3Service{
//     private client : S3Client
//     constructor(){
//         this.client  = new S3Client({
//             region:AWS_REGION,
//             credentials:{
//                 accessKeyId:AWS_ACCESS_KET_ID,
//                 secretAccessKey:AWS_SECRET_ACCESS_KET_ID
//             }
//         })
//     }
//     async uploadAssets ({
//             Bucket=AWS_BUCKET_NAME,
//             path='general',
//             file,
//             ACL =ObjectCannedACL.private,
//             ContentType
//     }:{
//             Bucket? : string,
//             path?:string,
//             file:Express.Multer.File,
//             ACL?:ObjectCannedACL,
//             ContentType?:string
//     }){
//         const command = new PutObjectCommand({
//             Bucket,
//             Key : `socialMediaApp/${path}/${randomUUID}__${file.originalname}`,
//             ACL,
//             ContentType : file.mimetype || ContentType
//         })
//         if (!command.input.Key) {
//             throw new BadRequestException('fail to upload this asset ')
//         }
//         await this.client.send(command)
//         return command.input.Key
//     }

// }


// export const s3Service = new S3Service() 