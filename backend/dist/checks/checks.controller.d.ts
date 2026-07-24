import { ChecksService } from './checks.service';
import { CreateCheckDto, UpdateCheckDto } from './dto/create-check.dto';
export declare class ChecksController {
    private readonly checksService;
    constructor(checksService: ChecksService);
    create(dto: CreateCheckDto): Promise<import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(status?: string): Promise<(import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    reminders(days?: string): Promise<{
        upcoming: (import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        overdue: (import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        days: number;
    }>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateCheckDto): Promise<import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("./check.schema").CheckDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./check.schema").Check & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
