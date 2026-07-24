import { Document, Types } from 'mongoose';
export type LedgerEntryDocument = LedgerEntry & Document;
export declare enum LedgerDirection {
    DEBIT = "debit",
    CREDIT = "credit"
}
export declare enum PaymentMethodType {
    CASH = "cash",
    CARD = "card",
    BANK_TRANSFER = "bank_transfer",
    CHEQUE = "cheque",
    ONLINE = "online",
    OTHER = "other"
}
export declare enum LedgerRefType {
    MANUAL = "manual",
    SALE_INVOICE = "sale_invoice",
    PURCHASE_INVOICE = "purchase_invoice",
    OFFICIAL_INVOICE = "official_invoice",
    EXPENSE = "expense",
    INCOME = "income",
    PAYMENT = "payment",
    RECEIPT = "receipt",
    JOURNAL = "journal",
    OPENING = "opening",
    RETURN = "return",
    WITHDRAWAL = "withdrawal",
    SALARY = "salary",
    INVENTORY_ADJUSTMENT = "inventory_adjustment"
}
export declare class LedgerEntry {
    entryNumber: string;
    date: Date;
    account: Types.ObjectId;
    direction: LedgerDirection;
    amount: number;
    description?: string;
    refType: LedgerRefType;
    refId?: string;
    cashbox?: Types.ObjectId;
    bankAccount?: Types.ObjectId;
    customer?: Types.ObjectId;
    paymentMethod?: PaymentMethodType;
    balanceAfter: number;
    createdBy?: string;
}
export declare const LedgerEntrySchema: import("mongoose").Schema<LedgerEntry, import("mongoose").Model<LedgerEntry, any, any, any, any, any, LedgerEntry>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, LedgerEntry, Document<unknown, {}, LedgerEntry, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    entryNumber?: import("mongoose").SchemaDefinitionProperty<string, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    account?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    direction?: import("mongoose").SchemaDefinitionProperty<LedgerDirection, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amount?: import("mongoose").SchemaDefinitionProperty<number, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    refType?: import("mongoose").SchemaDefinitionProperty<LedgerRefType, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    refId?: import("mongoose").SchemaDefinitionProperty<string | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cashbox?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bankAccount?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentMethod?: import("mongoose").SchemaDefinitionProperty<PaymentMethodType | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    balanceAfter?: import("mongoose").SchemaDefinitionProperty<number, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdBy?: import("mongoose").SchemaDefinitionProperty<string | undefined, LedgerEntry, Document<unknown, {}, LedgerEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LedgerEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, LedgerEntry>;
