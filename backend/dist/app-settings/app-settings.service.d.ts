import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { AppSettingsDocument } from './app-settings.schema';
import { UpdateAppSettingsDto } from './dto/update-app-settings.dto';
export type AppPasswordKind = 'delete' | 'editPurchase';
export declare class AppSettingsService implements OnModuleInit {
    private settingsModel;
    constructor(settingsModel: Model<AppSettingsDocument>);
    onModuleInit(): Promise<void>;
    private envFallback;
    ensureDefaults(): Promise<AppSettingsDocument>;
    getSettings(): Promise<any>;
    getPassword(kind: AppPasswordKind): Promise<string>;
    verifyPassword(kind: AppPasswordKind, password?: string): Promise<boolean>;
    assertPassword(kind: AppPasswordKind, password?: string): Promise<void>;
    updateSettings(dto: UpdateAppSettingsDto): Promise<any>;
    getGradingRules(): Promise<{
        autoGradeEnabled: boolean;
        goldenMinInvoiceCount: number;
        goldenMinTotalAmount: number;
        goldenMinPaidInvoices: number;
    }>;
}
