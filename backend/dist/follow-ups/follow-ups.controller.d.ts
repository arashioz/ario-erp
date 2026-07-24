import { FollowUpsService } from './follow-ups.service';
export declare class FollowUpsController {
    private readonly followUpsService;
    constructor(followUpsService: FollowUpsService);
    list(days?: string): Promise<{
        days: number;
        cutoff: Date;
        items: Record<string, unknown>[];
    }>;
    upsert(customerId: string, body: {
        done?: boolean;
        notes?: string;
        marketer?: string;
        remindAt?: string | null;
    }): Promise<(import("mongoose").Document<unknown, {}, import("./follow-up.schema").FollowUpDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./follow-up.schema").FollowUp & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
