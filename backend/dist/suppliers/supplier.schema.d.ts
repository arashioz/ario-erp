import { Document } from 'mongoose';
export type SupplierDocument = Supplier & Document;
export declare class Supplier {
    name: string;
    phone?: string;
    contactPerson?: string;
    notes?: string;
    openingBalance: number;
    isActive: boolean;
}
export declare const SupplierSchema: import("mongoose").Schema<Supplier, import("mongoose").Model<Supplier, any, any, any, any, any, Supplier>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Supplier, Document<unknown, {}, Supplier, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string | undefined, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    contactPerson?: import("mongoose").SchemaDefinitionProperty<string | undefined, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    openingBalance?: import("mongoose").SchemaDefinitionProperty<number, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Supplier>;
