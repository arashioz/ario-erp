import { PurchaseInvoicesService } from './purchase-invoice.service';
import { CreatePurchaseInvoiceDto } from './dto/create-purchase-invoice.dto';
import { UpdatePurchaseInvoiceDto } from './dto/update-purchase-invoice.dto';
export declare class PurchaseInvoicesController {
    private readonly purchaseInvoicesService;
    constructor(purchaseInvoicesService: PurchaseInvoicesService);
    create(createPurchaseInvoiceDto: CreatePurchaseInvoiceDto): Promise<import("mongoose").Document<unknown, {}, import("./purchase-invoice.schema").PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./purchase-invoice.schema").PurchaseInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, import("./purchase-invoice.schema").PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./purchase-invoice.schema").PurchaseInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./purchase-invoice.schema").PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./purchase-invoice.schema").PurchaseInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdatePurchaseInvoiceDto): Promise<import("mongoose").Document<unknown, {}, import("./purchase-invoice.schema").PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./purchase-invoice.schema").PurchaseInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
