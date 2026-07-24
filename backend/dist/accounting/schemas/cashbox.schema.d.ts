import { Document, Types } from 'mongoose';
export type CashboxDocument = Cashbox & Document;
export declare class Cashbox {
    name: string;
    location?: string;
    openingBalance: number;
    currentBalance: number;
    closingBalance: number;
    account?: Types.ObjectId;
    isActive: boolean;
    notes?: string;
}
export declare const CashboxSchema: import("mongoose").Schema<Cashbox, import("mongoose").Model<Cashbox, any, any, any, any, any, Cashbox>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Cashbox, Document<unknown, {}, Cashbox, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    location?: import("mongoose").SchemaDefinitionProperty<string | undefined, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    openingBalance?: import("mongoose").SchemaDefinitionProperty<number, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    currentBalance?: import("mongoose").SchemaDefinitionProperty<number, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    closingBalance?: import("mongoose").SchemaDefinitionProperty<number, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    account?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, Cashbox, Document<unknown, {}, Cashbox, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Cashbox & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Cashbox>;
