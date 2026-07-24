import { Model, Types } from 'mongoose';
import { SaleInvoice, SaleInvoiceDocument } from './sale-invoice.schema';
import { CreateSaleInvoiceDto, UpdateSaleInvoiceDto } from './dto/create-sale-invoice.dto';
import { ProductsService } from '../../products/products.service';
import { CustomersService } from '../../customers/customers.service';
import { MarketersService } from '../../marketers/marketers.service';
import { FestivalsService } from '../../festivals/festivals.service';
import { AccountingService } from '../../accounting/accounting.service';
import { CustomerGradingService } from '../../customers/customer-grading.service';
export declare class SaleInvoicesService {
    private saleInvoiceModel;
    private productsService;
    private customersService;
    private marketersService;
    private festivalsService;
    private accountingService;
    private customerGradingService;
    constructor(saleInvoiceModel: Model<SaleInvoiceDocument>, productsService: ProductsService, customersService: CustomersService, marketersService: MarketersService, festivalsService: FestivalsService, accountingService: AccountingService, customerGradingService: CustomerGradingService);
    create(createSaleInvoiceDto: CreateSaleInvoiceDto): Promise<import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string, saleType?: string, marketerId?: string): Promise<(import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateSaleInvoiceDto): Promise<import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    paymentReminders(days?: number): Promise<{
        upcoming: (import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        overdue: (import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        all: (import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    markPaid(id: string): Promise<import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    generatePdf(id: string): Promise<{
        buffer: Buffer;
        filename: string;
    }>;
    remove(id: string, password?: string): Promise<{
        success: boolean;
        invoiceNumber: string;
    }>;
}
