import { Document, Types } from 'mongoose';
export type PurchaseInvoiceDocument = PurchaseInvoice & Document;
export interface PurchaseItem {
    product: Types.ObjectId;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}
export declare class PurchaseInvoice {
    invoiceNumber: string;
    date: Date;
    supplier: string;
    supplierId?: Types.ObjectId;
    totalAmount: number;
    paidAmount: number;
    paymentStatus: 'unpaid' | 'partial' | 'paid';
    totalQuantity: number;
    items: PurchaseItem[];
    isApplied: boolean;
}
export declare const PurchaseInvoiceSchema: import("mongoose").Schema<PurchaseInvoice, import("mongoose").Model<PurchaseInvoice, any, any, any, any, any, PurchaseInvoice>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    invoiceNumber?: import("mongoose").SchemaDefinitionProperty<string, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    supplier?: import("mongoose").SchemaDefinitionProperty<string, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    supplierId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalAmount?: import("mongoose").SchemaDefinitionProperty<number, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paidAmount?: import("mongoose").SchemaDefinitionProperty<number, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentStatus?: import("mongoose").SchemaDefinitionProperty<"unpaid" | "partial" | "paid", PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalQuantity?: import("mongoose").SchemaDefinitionProperty<number, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    items?: import("mongoose").SchemaDefinitionProperty<PurchaseItem[], PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isApplied?: import("mongoose").SchemaDefinitionProperty<boolean, PurchaseInvoice, Document<unknown, {}, PurchaseInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PurchaseInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, PurchaseInvoice>;
