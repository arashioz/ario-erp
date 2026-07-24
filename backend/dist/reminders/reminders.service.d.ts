import { Model, Types } from 'mongoose';
import { Reminder, ReminderDocument } from './reminder.schema';
import { FollowUpDocument } from '../follow-ups/follow-up.schema';
import { SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
import { CheckDocument } from '../checks/check.schema';
export declare class RemindersService {
    private reminderModel;
    private followUpModel;
    private saleInvoiceModel;
    private checkModel;
    constructor(reminderModel: Model<ReminderDocument>, followUpModel: Model<FollowUpDocument>, saleInvoiceModel: Model<SaleInvoiceDocument>, checkModel: Model<CheckDocument>);
    list(includeDone?: boolean): Promise<(import("mongoose").Document<unknown, {}, ReminderDocument, {}, import("mongoose").DefaultSchemaOptions> & Reminder & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    create(body: {
        title: string;
        body?: string;
        remindAt: string;
        customerId?: string;
        customerName?: string;
        customerPhone?: string;
        kind?: string;
    }): Promise<import("mongoose").Document<unknown, {}, ReminderDocument, {}, import("mongoose").DefaultSchemaOptions> & Reminder & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, body: Partial<{
        title: string;
        body: string;
        remindAt: string;
        done: boolean;
        kind: string;
    }>): Promise<import("mongoose").Document<unknown, {}, ReminderDocument, {}, import("mongoose").DefaultSchemaOptions> & Reminder & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
    dashboard(daysAhead?: number): Promise<{
        daysAhead: number;
        overdueCount: number;
        todayCount: number;
        total: number;
        items: {
            id: string;
            source: string;
            title: string;
            body: string;
            remindAt: Date | string;
            overdue: boolean;
            href: string;
            phone?: string;
            canMarkPaid?: boolean;
        }[];
    }>;
}
