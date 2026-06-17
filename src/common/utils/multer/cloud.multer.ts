import multer from "multer";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import type { Request } from "express";
import { storageApporachEnum } from "../../enums/multer.enum.js";
import { fileFilter } from "./validation.multer.js";

export const cloudFileUpload = ({
    storageApproach = storageApporachEnum.MEMORY,
    validation=[],
    maxsize=2
}:{
    storageApproach?:storageApporachEnum,
    validation:string[],
    maxsize?:number
})=>{
    
    // const storage = multer.memoryStorage()
    const storage = storageApproach == storageApporachEnum.MEMORY? multer.memoryStorage() :multer.diskStorage({
        destination(req:Request, file:Express.Multer.File, callback: (error: Error | null, destination: string) => void) {
            callback(null,tmpdir())
        },
        filename(req:Request, file:Express.Multer.File, callback: (error: Error | null, destination: string) => void) {
            callback(null,`${randomUUID()}__${file.originalname}`)
        },
    })
    return multer({fileFilter:fileFilter(validation),storage,limits:{fileSize:maxsize * 1024 * 1024}})
}