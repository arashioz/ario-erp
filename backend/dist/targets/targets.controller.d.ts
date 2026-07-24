import { TargetsService } from './targets.service';
import { UpsertTargetDto } from './dto/upsert-target.dto';
export declare class TargetsController {
    private readonly targetsService;
    constructor(targetsService: TargetsService);
    upsert(dto: UpsertTargetDto): Promise<import("mongoose").Document<unknown, {}, import("./target.schema").TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./target.schema").Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(year?: string): Promise<(import("mongoose").Document<unknown, {}, import("./target.schema").TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./target.schema").Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    progress(year?: string, month?: string): Promise<{
        year: number;
        month: number;
        monthly: {
            target: (import("mongoose").Document<unknown, {}, import("./target.schema").TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./target.schema").Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            } & {
                id: string;
            }) | {
                revenueTarget: number;
                salesTarget: number;
            };
            actual: {
                revenue: any;
                sales: any;
                invoices: any;
            };
            revenuePercent: number;
            salesPercent: number;
        };
        yearly: {
            target: (import("mongoose").Document<unknown, {}, import("./target.schema").TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./target.schema").Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            } & {
                id: string;
            }) | {
                revenueTarget: number;
                salesTarget: number;
            };
            actual: {
                revenue: any;
                sales: any;
                invoices: any;
            };
            revenuePercent: number;
            salesPercent: number;
        };
    }>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./target.schema").TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./target.schema").Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
