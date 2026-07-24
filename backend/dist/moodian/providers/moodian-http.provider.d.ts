import { MoodianApiProvider, MoodianSubmitRequest, MoodianSubmitResult } from './moodian-api.provider';
export declare class MoodianHttpProvider implements MoodianApiProvider {
    private readonly logger;
    submit(req: MoodianSubmitRequest): Promise<MoodianSubmitResult>;
    inquiry(externalUid: string, apiBaseUrl: string, inquiryPath: string, token?: string): Promise<MoodianSubmitResult>;
    private joinUrl;
}
