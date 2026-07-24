import { TaxService } from './tax.service';
import { CalculateTaxDto, CreateFiscalYearDto, UpdateTaxSettingsDto } from './dto/tax.dto';
export declare class TaxController {
    private readonly taxService;
    constructor(taxService: TaxService);
    getSettings(): Promise<import("./schemas/tax-settings.schema").TaxSettings & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateSettings(dto: UpdateTaxSettingsDto): Promise<import("./schemas/tax-settings.schema").TaxSettingsDocument>;
    calculate(dto: CalculateTaxDto): Promise<import("./tax.service").TaxBreakdown>;
    listFiscalYears(): Promise<(import("./schemas/fiscal-year.schema").FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    currentFiscalYear(): Promise<(import("./schemas/fiscal-year.schema").FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    createFiscalYear(dto: CreateFiscalYearDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/fiscal-year.schema").FiscalYearDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/fiscal-year.schema").FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    setCurrent(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/fiscal-year.schema").FiscalYearDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/fiscal-year.schema").FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    close(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/fiscal-year.schema").FiscalYearDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/fiscal-year.schema").FiscalYear & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    history(limit?: string): Promise<(import("./schemas/tax-history.schema").TaxHistory & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    report(from?: string, to?: string): Promise<{
        from: string | null;
        to: string | null;
        note: string;
    }>;
}
