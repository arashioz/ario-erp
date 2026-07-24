import { OnModuleInit } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import { MoodianCredentialsDocument } from './schemas/moodian-credentials.schema';
import { MoodianSubmission, MoodianSubmissionDocument } from './schemas/moodian-submission.schema';
import { MoodianLog, MoodianLogDocument } from './schemas/moodian-log.schema';
import { OfficialInvoiceDocument } from '../official-invoices/official-invoice.schema';
import { type MoodianApiProvider } from './providers/moodian-api.provider';
import { UpdateMoodianCredentialsDto, MoodianWebhookDto } from './dto/moodian.dto';
import { AuditService } from '../audit/audit.service';
export declare class MoodianService implements OnModuleInit {
    private readonly credModel;
    private readonly submissionModel;
    private readonly logModel;
    private readonly officialModel;
    private readonly api;
    private readonly auditService;
    constructor(credModel: Model<MoodianCredentialsDocument>, submissionModel: Model<MoodianSubmissionDocument>, logModel: Model<MoodianLogDocument>, officialModel: Model<OfficialInvoiceDocument>, api: MoodianApiProvider, auditService: AuditService);
    onModuleInit(): Promise<void>;
    private getCredDoc;
    getCredentialsPublic(): Promise<{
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
    enqueue(officialInvoiceId: string): Promise<import("mongoose").Document<unknown, {}, MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & MoodianSubmission & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    private buildPayload;
    processQueue(limit?: number): Promise<{
        processed: number;
        results: (import("mongoose").Document<unknown, {}, MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & MoodianSubmission & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    attemptSubmit(submissionId: string): Promise<import("mongoose").Document<unknown, {}, MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & MoodianSubmission & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    retry(submissionId: string): Promise<import("mongoose").Document<unknown, {}, MoodianSubmissionDocument, {}, import("mongoose").DefaultSchemaOptions> & MoodianSubmission & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    listSubmissions(status?: string): Promise<(MoodianSubmission & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    listLogs(limit?: number): Promise<(MoodianLog & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    handleWebhook(dto: MoodianWebhookDto): Promise<{
        ok: boolean;
        matched: boolean;
        submissionId?: undefined;
    } | {
        ok: boolean;
        matched: boolean;
        submissionId: string;
    }>;
}
