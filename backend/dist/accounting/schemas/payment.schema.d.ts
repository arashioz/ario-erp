import { Document, Types } from 'mongoose';
import { PaymentMethodType } from './ledger-entry.schema';
import { DocStatus } from './expense.schema';
export type AccPaymentDocument = AccPayment & Document;
export declare enum PaymentStatus {
    PENDING = "pending",
    PARTIAL = "partial",
    PAID = "paid",
    CANCELLED = "cancelled"
}
export declare class AccPayment {
    paymentNumber: string;
    date: Date;
    kind: 'payment' | 'receipt';
    amount: number;
    method: PaymentMethodType;
    status: PaymentStatus;
    customer?: Types.ObjectId;
    supplier?: Types.ObjectId;
    partyName?: string;
    purchaseInvoiceId?: Types.ObjectId;
    cashbox?: Types.ObjectId;
    bankAccount?: Types.ObjectId;
    saleInvoiceId?: string;
    description?: string;
    docStatus: DocStatus;
    paidAmount: number;
    remainingAmount: number;
}
export declare const AccPaymentSchema: import("mongoose").Schema<AccPayment, import("mongoose").Model<AccPayment, any, any, any, any, any, AccPayment>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, AccPayment, Document<unknown, {}, AccPayment, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    paymentNumber?: import("mongoose").SchemaDefinitionProperty<string, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    kind?: import("mongoose").SchemaDefinitionProperty<"payment" | "receipt", AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amount?: import("mongoose").SchemaDefinitionProperty<number, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    method?: import("mongoose").SchemaDefinitionProperty<PaymentMethodType, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<PaymentStatus, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    supplier?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    partyName?: import("mongoose").SchemaDefinitionProperty<string | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    purchaseInvoiceId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cashbox?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bankAccount?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    saleInvoiceId?: import("mongoose").SchemaDefinitionProperty<string | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    docStatus?: import("mongoose").SchemaDefinitionProperty<DocStatus, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paidAmount?: import("mongoose").SchemaDefinitionProperty<number, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    remainingAmount?: import("mongoose").SchemaDefinitionProperty<number, AccPayment, Document<unknown, {}, AccPayment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AccPayment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, AccPayment>;
