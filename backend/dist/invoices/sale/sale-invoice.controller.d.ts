import type { Response } from 'express';
import { SaleInvoicesService } from './sale-invoice.service';
import { CreateSaleInvoiceDto, UpdateSaleInvoiceDto } from './dto/create-sale-invoice.dto';
export declare class SaleInvoicesController {
    private readonly saleInvoicesService;
    constructor(saleInvoicesService: SaleInvoicesService);
    create(createSaleInvoiceDto: CreateSaleInvoiceDto): Promise<import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string, saleType?: string, marketer?: string): Promise<(import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    paymentReminders(days?: string): Promise<{
        upcoming: (import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        overdue: (import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        all: (import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    pdf(id: string, res: Response): Promise<void>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    markPaid(id: string): Promise<import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateSaleInvoiceDto): Promise<import("mongoose").Document<unknown, {}, import("./sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string, body: {
        password?: string;
    }): Promise<{
        success: boolean;
        invoiceNumber: string;
    }>;
}
