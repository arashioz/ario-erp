import { ProformaInvoicesService } from './proforma-invoice.service';
import { ChangeProformaStatusDto, CreateProformaDto, UpdateProformaDto } from './dto/proforma.dto';
export declare class ProformaInvoicesController {
    private readonly service;
    constructor(service: ProformaInvoicesService);
    create(dto: CreateProformaDto): Promise<import("mongoose").Document<unknown, {}, import("./proforma-invoice.schema").ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./proforma-invoice.schema").ProformaInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(status?: string): Promise<(import("./proforma-invoice.schema").ProformaInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<import("./proforma-invoice.schema").ProformaInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: UpdateProformaDto): Promise<import("mongoose").Document<unknown, {}, import("./proforma-invoice.schema").ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./proforma-invoice.schema").ProformaInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    changeStatus(id: string, dto: ChangeProformaStatusDto): Promise<import("mongoose").Document<unknown, {}, import("./proforma-invoice.schema").ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./proforma-invoice.schema").ProformaInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    convert(id: string): Promise<{
        proforma: import("mongoose").Document<unknown, {}, import("./proforma-invoice.schema").ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./proforma-invoice.schema").ProformaInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        official: import("mongoose").Document<unknown, {}, import("../official-invoices/official-invoice.schema").OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../official-invoices/official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    remove(id: string): Promise<{
        ok: boolean;
    }>;
}
