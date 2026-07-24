export declare class UpdateMoodianCredentialsDto {
    clientId?: string;
    clientSecret?: string;
    apiToken?: string;
    certificatePem?: string;
    privateKey?: string;
    apiBaseUrl?: string;
    submitPath?: string;
    inquiryPath?: string;
    sandbox?: boolean;
    enabled?: boolean;
    notes?: string;
}
export declare class EnqueueMoodianDto {
    officialInvoiceId?: string;
}
export declare class MoodianWebhookDto {
    externalUid?: string;
    status?: string;
    payload?: Record<string, unknown>;
}
