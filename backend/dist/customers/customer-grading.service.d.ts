import { Model, Types } from 'mongoose';
import { Customer, CustomerDocument } from './customer.schema';
import { SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
import { AppSettingsService } from '../app-settings/app-settings.service';
export declare class CustomerGradingService {
    private customerModel;
    private saleInvoiceModel;
    private appSettingsService;
    constructor(customerModel: Model<CustomerDocument>, saleInvoiceModel: Model<SaleInvoiceDocument>, appSettingsService: AppSettingsService);
    private computeGrade;
    recalculateCustomer(customerId: string): Promise<(import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    recalculateAll(): Promise<{
        updated: number;
    }>;
}
