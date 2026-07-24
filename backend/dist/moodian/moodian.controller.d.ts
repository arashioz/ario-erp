import { MoodianService } from './moodian.service';
import { EnqueueMoodianDto, MoodianWebhookDto, UpdateMoodianCredentialsDto } from './dto/moodian.dto';
export declare class MoodianController {
    private readonly moodianService;
    constructor(moodianService: MoodianService);
    getCredentials(): Promise<{
        key: string;
        apiBaseUrl: string;
        submitPath: string;
        inquiryPath: string;
        sandbox: boolean;
        enabled: boolean;
        notes: string | undefined;
        hasClientId: boolean;
        hasClientSecret: boolean;
        hasApiToken: boolean;
        hasCertificate: boolean;
        hasPrivateKey: boolean;
        updatedAt: any;
    }>;
    updateCredentials(dto: UpdateMoodianCredentialsDto): Promise<{
        key: string;
        apiBaseUrl: string;
        submitPath: string;
        inquiryPath: string;
        sandbox: boolean;
        enabled: boolean;
        notes: string | undefined;
        hasClientId: boolean;
        hasClientSecret: boolean;
        hasApiToken: boolean;
        hasCertificate: boolean;
        hasPrivateKey: boolean;
        updatedAt: any;
    }>;
    enqueue(officialInvoiceId: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/moodian-submission.schema").MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/moodian-submission.schema").MoodianSubmission & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    enqueueBody(dto: EnqueueMoodianDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/moodian-submission.schema").MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/moodian-submission.schema").MoodianSubmission & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    processQueue(limit?: string): Promise<{
        processed: number;
        results: (import("mongoose").Document<unknown, {}, import("./schemas/moodian-submission.schema").MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/moodian-submission.schema").MoodianSubmission & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    retry(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/moodian-submission.schema").MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/moodian-submission.schema").MoodianSubmission & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    list(status?: string): Promise<(import("./schemas/moodian-submission.schema").MoodianSubmission & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    logs(limit?: string): Promise<(import("./schemas/moodian-log.schema").MoodianLog & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    webhook(dto: MoodianWebhookDto): Promise<{
        ok: boolean;
        matched: boolean;
        submissionId?: undefined;
    } | {
        ok: boolean;
        matched: boolean;
        submissionId: string;
    }>;
}
