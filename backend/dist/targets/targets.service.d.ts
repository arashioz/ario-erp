import { Model } from 'mongoose';
import { Target, TargetDocument } from './target.schema';
import { UpsertTargetDto } from './dto/upsert-target.dto';
import { SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
export declare class TargetsService {
    private targetModel;
    private saleInvoiceModel;
    constructor(targetModel: Model<TargetDocument>, saleInvoiceModel: Model<SaleInvoiceDocument>);
    upsert(dto: UpsertTargetDto): Promise<import("mongoose").Document<unknown, {}, TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(year?: number): Promise<(import("mongoose").Document<unknown, {}, TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    getProgress(year?: number, month?: number): Promise<{
        year: number;
        month: number;
        monthly: {
            target: (import("mongoose").Document<unknown, {}, TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            } & {
                id: string;
            }) | {
                revenueTarget: number;
                salesTarget: number;
            };
            actual: {
                revenue: any;
                sales: any;
                invoices: any;
            };
            revenuePercent: number;
            salesPercent: number;
        };
        yearly: {
            target: (import("mongoose").Document<unknown, {}, TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            } & {
                id: string;
            }) | {
                revenueTarget: number;
                salesTarget: number;
            };
            actual: {
                revenue: any;
                sales: any;
                invoices: any;
            };
            revenuePercent: number;
            salesPercent: number;
        };
    }>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, TargetDocument, {}, import("mongoose").DefaultSchemaOptions> & Target & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
