import { HydratedDocument } from "mongoose";

export interface IPaginate<TRowDoc>{

        docs:HydratedDocument<TRowDoc>[],
        pages?:number|string|undefined,
        size?:number|string|undefined,
        currentPage?:number|string|undefined
}