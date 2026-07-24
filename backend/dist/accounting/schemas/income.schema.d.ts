import { Document, Types } from 'mongoose';
import { DocStatus } from './expense.schema';
export type IncomeDocument = Income & Document;
export declare enum IncomeCategory {
    SALES = "sales",
    SERVICES = "services",
    OTHER = "other"
}
export declare class Income {
    incomeNumber: string;
    date: Date;
    category: IncomeCategory;
    amount: number;
    description?: string;
    status: DocStatus;
    cashbox?: Types.ObjectId;
    bankAccount?: Types.ObjectId;
    customer?: Types.ObjectId;
}
export declare const IncomeSchema: import("mongoose").Schema<Income, import("mongoose").Model<Income, any, any, any, any, any, Income>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Income, Document<unknown, {}, Income, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    incomeNumber?: import("mongoose").SchemaDefinitionProperty<string, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<IncomeCategory, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amount?: import("mongoose").SchemaDefinitionProperty<number, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<DocStatus, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cashbox?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bankAccount?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Income, Document<unknown, {}, Income, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Income & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Income>;
