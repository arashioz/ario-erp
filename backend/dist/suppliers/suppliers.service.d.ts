import { Model, Types } from 'mongoose';
import { Supplier, SupplierDocument } from './supplier.schema';
import { PurchaseInvoice, PurchaseInvoiceDocument } from '../invoices/purchase/purchase-invoice.schema';
import { AccPayment, AccPaymentDocument } from '../accounting/schemas/payment.schema';
export declare class SuppliersService {
    private supplierModel;
    private purchaseModel;
    private paymentModel;
    constructor(supplierModel: Model<SupplierDocument>, purchaseModel: Model<PurchaseInvoiceDocument>, paymentModel: Model<AccPaymentDocument>);
    create(body: {
        name: string;
        phone?: string;
        contactPerson?: string;
        notes?: string;
        openingBalance?: number;
    }): Promise<import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, body: Partial<Supplier>): Promise<import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getBalance(supplierId: string): Promise<{
        supplierId: string;
        openingBalance: number;
        purchaseTotal: any;
        purchaseCount: any;
        paidTotal: any;
        paymentCount: any;
        currentDebt: number;
    }>;
    listWithBalances(): Promise<{
        supplierId: string;
        openingBalance: number;
        purchaseTotal: any;
        purchaseCount: any;
        paidTotal: any;
        paymentCount: any;
        currentDebt: number;
        name: string;
        phone?: string;
        contactPerson?: string;
        notes?: string;
        isActive: boolean;
        _id: Types.ObjectId;
        $locals: Record<string, unknown>;
        $op: "save" | "validate" | "remove" | null;
        $where: Record<string, unknown>;
        baseModelName?: string;
        collection: import("mongoose").Collection;
        db: import("mongoose").Connection;
        errors?: import("mongoose").Error.ValidationError;
        isNew: boolean;
        schema: import("mongoose").Schema;
        __v: number;
    }[]>;
    financial(supplierId: string): Promise<{
        supplier: import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        balance: {
            supplierId: string;
            openingBalance: number;
            purchaseTotal: any;
            purchaseCount: any;
            paidTotal: any;
            paymentCount: any;
            currentDebt: number;
        };
        purchaseHistory: (PurchaseInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        paymentHistory: (AccPayment & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    findByName(name: string): Promise<(import("mongoose").Document<unknown, {}, SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & Supplier & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
