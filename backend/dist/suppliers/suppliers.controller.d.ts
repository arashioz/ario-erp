import { SuppliersService } from './suppliers.service';
export declare class SuppliersController {
    private readonly suppliers;
    constructor(suppliers: SuppliersService);
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, import("./supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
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
        _id: import("mongoose").Types.ObjectId;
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
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    financial(id: string): Promise<{
        supplier: import("mongoose").Document<unknown, {}, import("./supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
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
        purchaseHistory: (import("../invoices/purchase/purchase-invoice.schema").PurchaseInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        paymentHistory: (import("../accounting/schemas/payment.schema").AccPayment & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    create(body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("./supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
