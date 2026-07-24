import type { Request, Response } from 'express';
import { OfficialInvoicesService } from './official-invoice.service';
import { ChangeOfficialStatusDto, CreateOfficialInvoiceDto, UpdateOfficialInvoiceDto } from './dto/official-invoice.dto';
export declare class OfficialInvoicesController {
    private readonly service;
    constructor(service: OfficialInvoicesService);
    private meta;
    create(dto: CreateOfficialInvoiceDto, req: Request): Promise<import("mongoose").Document<unknown, {}, import("./official-invoice.schema").OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(status?: string, search?: string, fiscalYear?: string): Promise<(import("./official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    taxReport(from?: string, to?: string): Promise<{
        summary: {
            count: number;
            subtotal: number;
            vatTotal: number;
            taxTotal: number;
            finalAmount: number;
        };
        invoices: (import("./official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    pdf(id: string, res: Response): Promise<void>;
    findOne(id: string): Promise<import("./official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: UpdateOfficialInvoiceDto, req: Request): Promise<import("mongoose").Document<unknown, {}, import("./official-invoice.schema").OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    changeStatus(id: string, dto: ChangeOfficialStatusDto, req: Request): Promise<import("mongoose").Document<unknown, {}, import("./official-invoice.schema").OfficialInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./official-invoice.schema").OfficialInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string, body: {
        password?: string;
    }, req: Request): Promise<{
        ok: boolean;
    }>;
}
