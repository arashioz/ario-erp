export type MoodianSubmitRequest = {
    invoiceNumber: string;
    payload: Record<string, unknown>;
    apiBaseUrl: string;
    submitPath: string;
    token?: string;
    clientId?: string;
    clientSecret?: string;
    sandbox: boolean;
};
export type MoodianSubmitResult = {
    ok: boolean;
    externalUid?: string;
    taxId?: string;
    status: 'submitted' | 'accepted' | 'rejected' | 'pending' | 'failed';
    response: Record<string, unknown>;
    error?: string;
};
export interface MoodianApiProvider {
    submit(req: MoodianSubmitRequest): Promise<MoodianSubmitResult>;
    inquiry?(externalUid: string, apiBaseUrl: string, inquiryPath: string, token?: string): Promise<MoodianSubmitResult>;
}
export declare const MOODIAN_API_PROVIDER = "MOODIAN_API_PROVIDER";
