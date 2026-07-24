import { Model } from 'mongoose';
import { Check, CheckDocument } from './check.schema';
import { CreateCheckDto, UpdateCheckDto } from './dto/create-check.dto';
export declare class ChecksService {
    private checkModel;
    constructor(checkModel: Model<CheckDocument>);
    create(dto: CreateCheckDto): Promise<import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(status?: string): Promise<(import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    getReminders(days?: number): Promise<{
        upcoming: (import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        overdue: (import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        days: number;
    }>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateCheckDto): Promise<import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
