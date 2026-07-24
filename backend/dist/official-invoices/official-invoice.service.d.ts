import { Model, Types } from 'mongoose';
import { OfficialInvoice, OfficialInvoiceDocument } from './official-invoice.schema';
import { ChangeOfficialStatusDto, CreateOfficialInvoiceDto, UpdateOfficialInvoiceDto } from './dto/official-invoice.dto';
import { TaxService } from '../tax/tax.service';
import { CompanyService } from '../company/company.service';
import { AccountingService } from '../accounting/accounting.service';
import { AuditService } from '../audit/audit.service';
export declare class OfficialInvoicesService {
    private readonly invoiceModel;
    private readonly taxService;
    private readonly companyService;
    private readonly accountingService;
    private readonly auditService;
    constructor(invoiceModel: Model<OfficialInvoiceDocument>, taxService: TaxService, companyService: CompanyService, accountingService: AccountingService, auditService: AuditService);
    private nextSequential;
    private buildItems;
    create(dto: CreateOfficialInvoiceDto, meta?: {
        actorId?: string;
        actorName?: string;
        ip?: string;
    }): Promise<import("mongoose").Document<unknown, {}, OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(query: {
        status?: string;
        search?: string;
        fiscalYear?: string;
    }): Promise<(OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: UpdateOfficialInvoiceDto, meta?: {
        actorId?: string;
        actorName?: string;
        ip?: string;
    }): Promise<import("mongoose").Document<unknown, {}, OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    changeStatus(id: string, dto: ChangeOfficialStatusDto, meta?: {
        actorId?: string;
        actorName?: string;
        ip?: string;
    }): Promise<import("mongoose").Document<unknown, {}, OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    softDelete(id: string, password?: string, meta?: {
        actorId?: string;
        actorName?: string;
        ip?: string;
    }): Promise<{
        ok: boolean;
    }>;
    taxReport(from?: Date, to?: Date): Promise<{
        summary: {
            count: number;
            subtotal: number;
            vatTotal: number;
            taxTotal: number;
            finalAmount: number;
        };
        invoices: (OfficialInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    generatePdf(id: string): Promise<{
        buffer: Buffer<ArrayBufferLike>;
        filename: string;
    }>;
}
