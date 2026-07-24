import { Model } from 'mongoose';
import { PurchaseInvoice, PurchaseInvoiceDocument } from './purchase-invoice.schema';
import { CreatePurchaseInvoiceDto } from './dto/create-purchase-invoice.dto';
import { UpdatePurchaseInvoiceDto } from './dto/update-purchase-invoice.dto';
import { ProductsService } from '../../products/products.service';
import { AccountingService } from '../../accounting/accounting.service';
import { AppSettingsService } from '../../app-settings/app-settings.service';
import { SuppliersService } from '../../suppliers/suppliers.service';
import { Types } from 'mongoose';
export declare class PurchaseInvoicesService {
    private purchaseInvoiceModel;
    private productsService;
    private accountingService;
    private appSettingsService;
    private suppliersService;
    constructor(purchaseInvoiceModel: Model<PurchaseInvoiceDocument>, productsService: ProductsService, accountingService: AccountingService, appSettingsService: AppSettingsService, suppliersService: SuppliersService);
    create(createPurchaseInvoiceDto: CreatePurchaseInvoiceDto): Promise<import("mongoose").Document<unknown, {}, PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & PurchaseInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & PurchaseInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & PurchaseInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdatePurchaseInvoiceDto): Promise<import("mongoose").Document<unknown, {}, PurchaseInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & PurchaseInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string, password?: string): Promise<{
        success: boolean;
        invoiceNumber: string;
    }>;
}
