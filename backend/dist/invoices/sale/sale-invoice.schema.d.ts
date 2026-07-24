import { Document, Types } from 'mongoose';
export type SaleInvoiceDocument = SaleInvoice & Document;
export interface SaleItem {
    product: Types.ObjectId;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    unitCost?: number;
    totalCost?: number;
    inputMode?: 'kilo' | 'package';
    quantityKg?: number;
    packageCount?: number;
    weightPerPackage?: number;
}
export declare enum SaleType {
    WHOLESALE = "wholesale",
    RETAIL = "retail",
    SUPERMARKET = "supermarket"
}
export declare enum InvoicePaymentStatus {
    UNPAID = "unpaid",
    PARTIAL = "partial",
    PAID = "paid"
}
export interface InvoicePayments {
    cashAmount: number;
    cardAmount: number;
    checkAmount: number;
    creditAmount: number;
}
export declare class SaleInvoice {
    invoiceNumber: string;
    date: Date;
    customer: Types.ObjectId;
    saleType: SaleType;
    totalAmount: number;
    totalQuantity: number;
    totalCost: number;
    profit: number;
    profitPercent: number;
    items: SaleItem[];
    paymentMethod?: string;
    payments: InvoicePayments;
    paymentStatus: InvoicePaymentStatus;
    paymentDueDate?: Date;
    paidAt?: Date;
    notes?: string;
    marketer?: Types.ObjectId;
    order?: Types.ObjectId;
}
export declare const SaleInvoiceSchema: import("mongoose").Schema<SaleInvoice, import("mongoose").Model<SaleInvoice, any, any, any, any, any, SaleInvoice>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SaleInvoice, Document<unknown, {}, SaleInvoice, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    invoiceNumber?: import("mongoose").SchemaDefinitionProperty<string, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    saleType?: import("mongoose").SchemaDefinitionProperty<SaleType, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalAmount?: import("mongoose").SchemaDefinitionProperty<number, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalQuantity?: import("mongoose").SchemaDefinitionProperty<number, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalCost?: import("mongoose").SchemaDefinitionProperty<number, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    profit?: import("mongoose").SchemaDefinitionProperty<number, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    profitPercent?: import("mongoose").SchemaDefinitionProperty<number, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    items?: import("mongoose").SchemaDefinitionProperty<SaleItem[], SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentMethod?: import("mongoose").SchemaDefinitionProperty<string | undefined, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    payments?: import("mongoose").SchemaDefinitionProperty<InvoicePayments, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentStatus?: import("mongoose").SchemaDefinitionProperty<InvoicePaymentStatus, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentDueDate?: import("mongoose").SchemaDefinitionProperty<Date | undefined, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paidAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    marketer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    order?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, SaleInvoice, Document<unknown, {}, SaleInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SaleInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, SaleInvoice>;
