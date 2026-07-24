import { Document, Types } from 'mongoose';
export type CheckDocument = Check & Document;
export declare enum CheckStatus {
    PENDING = "pending",
    PAID = "paid",
    BOUNCED = "bounced",
    CANCELLED = "cancelled"
}
export declare class Check {
    checkNumber: string;
    amount: number;
    dueDate: Date;
    customer?: Types.ObjectId;
    customerName?: string;
    customerPhone?: string;
    bankName?: string;
    status: CheckStatus;
    saleInvoice?: Types.ObjectId;
    notes?: string;
    paidAt?: Date;
}
export declare const CheckSchema: import("mongoose").Schema<Check, import("mongoose").Model<Check, any, any, any, any, any, Check>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Check, Document<unknown, {}, Check, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    checkNumber?: import("mongoose").SchemaDefinitionProperty<string, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amount?: import("mongoose").SchemaDefinitionProperty<number, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    dueDate?: import("mongoose").SchemaDefinitionProperty<Date, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerName?: import("mongoose").SchemaDefinitionProperty<string | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerPhone?: import("mongoose").SchemaDefinitionProperty<string | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bankName?: import("mongoose").SchemaDefinitionProperty<string | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<CheckStatus, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    saleInvoice?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paidAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Check, Document<unknown, {}, Check, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Check & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Check>;
