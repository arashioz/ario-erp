import { Document } from 'mongoose';
export type MarketerDocument = Marketer & Document;
export declare class Marketer {
    name: string;
    phone: string;
    password: string;
    isActive: boolean;
    monthlyRevenueTarget: number;
}
export declare const MarketerSchema: import("mongoose").Schema<Marketer, import("mongoose").Model<Marketer, any, any, any, any, any, Marketer>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Marketer, Document<unknown, {}, Marketer, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Marketer & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Marketer, Document<unknown, {}, Marketer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Marketer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string, Marketer, Document<unknown, {}, Marketer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Marketer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    password?: import("mongoose").SchemaDefinitionProperty<string, Marketer, Document<unknown, {}, Marketer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Marketer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Marketer, Document<unknown, {}, Marketer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Marketer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    monthlyRevenueTarget?: import("mongoose").SchemaDefinitionProperty<number, Marketer, Document<unknown, {}, Marketer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Marketer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Marketer>;
