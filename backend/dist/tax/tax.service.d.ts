import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { FiscalYear, FiscalYearDocument } from './schemas/fiscal-year.schema';
import { TaxSettings, TaxSettingsDocument } from './schemas/tax-settings.schema';
import { TaxHistory, TaxHistoryDocument } from './schemas/tax-history.schema';
import { CalculateTaxDto, CreateFiscalYearDto, UpdateTaxSettingsDto } from './dto/tax.dto';
export type TaxBreakdown = {
    subtotal: number;
    discount: number;
    taxableAmount: number;
    vatPercent: number;
    vatAmount: number;
    otherTaxPercent: number;
    otherTaxAmount: number;
    totalTax: number;
    grandTotal: number;
    pricesIncludeVat: boolean;
};
export declare class TaxService implements OnModuleInit {
    private readonly settingsModel;
    private readonly fiscalModel;
    private readonly historyModel;
    constructor(settingsModel: Model<TaxSettingsDocument>, fiscalModel: Model<FiscalYearDocument>, historyModel: Model<TaxHistoryDocument>);
    onModuleInit(): Promise<void>;
    getSettings(): Promise<TaxSettings & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateSettings(dto: UpdateTaxSettingsDto, actorName?: string): Promise<TaxSettingsDocument>;
    calculate(input: {
        amount: number;
        discount?: number;
        vatPercent?: number;
        otherTaxPercent?: number;
        pricesIncludeVat?: boolean;
        vatEnabled?: boolean;
    }): TaxBreakdown;
    calculateWithSettings(dto: CalculateTaxDto): Promise<TaxBreakdown>;
    listFiscalYears(): Promise<(FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createFiscalYear(dto: CreateFiscalYearDto): Promise<import("mongoose").Document<unknown, {}, FiscalYearDocument, {}, import("mongoose").DefaultSchemaOptions> & FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    setCurrentFiscalYear(id: string): Promise<import("mongoose").Document<unknown, {}, FiscalYearDocument, {}, import("mongoose").DefaultSchemaOptions> & FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    closeFiscalYear(id: string): Promise<import("mongoose").Document<unknown, {}, FiscalYearDocument, {}, import("mongoose").DefaultSchemaOptions> & FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getCurrentFiscalYear(): Promise<(FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    history(limit?: number): Promise<(TaxHistory & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    taxReportSummary(from?: Date, to?: Date): Promise<{
        from: string | null;
        to: string | null;
        note: string;
    }>;
}
