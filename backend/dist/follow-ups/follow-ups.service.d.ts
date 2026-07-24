import { Model, Types } from 'mongoose';
import { FollowUp, FollowUpDocument } from './follow-up.schema';
import { CustomerDocument } from '../customers/customer.schema';
import { SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
export declare class FollowUpsService {
    private followUpModel;
    private customerModel;
    private saleInvoiceModel;
    constructor(followUpModel: Model<FollowUpDocument>, customerModel: Model<CustomerDocument>, saleInvoiceModel: Model<SaleInvoiceDocument>);
    listDue(days?: number): Promise<{
        days: number;
        cutoff: Date;
        items: Record<string, unknown>[];
    }>;
    upsert(customerId: string, body: {
        done?: boolean;
        notes?: string;
        marketer?: string;
        remindAt?: string | null;
    }): Promise<(import("mongoose").Document<unknown, {}, FollowUpDocument, {}, import("mongoose").DefaultSchemaOptions> & FollowUp & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
