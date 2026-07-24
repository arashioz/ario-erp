import { Model, Types } from 'mongoose';
import { ProformaInvoice, ProformaInvoiceDocument } from './proforma-invoice.schema';
import { ChangeProformaStatusDto, CreateProformaDto, UpdateProformaDto } from './dto/proforma.dto';
import { TaxService } from '../tax/tax.service';
import { OfficialInvoicesService } from '../official-invoices/official-invoice.service';
import { AuditService } from '../audit/audit.service';
export declare class ProformaInvoicesService {
    private readonly proformaModel;
    private readonly taxService;
    private readonly officialInvoicesService;
    private readonly auditService;
    constructor(proformaModel: Model<ProformaInvoiceDocument>, taxService: TaxService, officialInvoicesService: OfficialInvoicesService, auditService: AuditService);
    private nextNumber;
    private buildItems;
    create(dto: CreateProformaDto): Promise<import("mongoose").Document<unknown, {}, ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & ProformaInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(status?: string): Promise<(ProformaInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<ProformaInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: UpdateProformaDto): Promise<import("mongoose").Document<unknown, {}, ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & ProformaInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    changeStatus(id: string, dto: ChangeProformaStatusDto): Promise<import("mongoose").Document<unknown, {}, ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & ProformaInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    convertToOfficial(id: string): Promise<{
        proforma: import("mongoose").Document<unknown, {}, ProformaInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & ProformaInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        official: import("mongoose").Document<unknown, {}, import("../official-invoices/official-invoice.schema").OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../official-invoices/official-invoice.schema").OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    softDelete(id: string): Promise<{
        ok: boolean;
    }>;
}
