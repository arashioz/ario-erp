import { Document } from 'mongoose';
export type WarehouseDocument = Warehouse & Document;
export declare class Warehouse {
    name: string;
    address: string;
    manager: string;
    phone: string;
    isActive: boolean;
}
export declare const WarehouseSchema: import("mongoose").Schema<Warehouse, import("mongoose").Model<Warehouse, any, any, any, any, any, Warehouse>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Warehouse, Document<unknown, {}, Warehouse, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Warehouse & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Warehouse, Document<unknown, {}, Warehouse, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Warehouse & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string, Warehouse, Document<unknown, {}, Warehouse, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Warehouse & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    manager?: import("mongoose").SchemaDefinitionProperty<string, Warehouse, Document<unknown, {}, Warehouse, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Warehouse & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string, Warehouse, Document<unknown, {}, Warehouse, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Warehouse & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Warehouse, Document<unknown, {}, Warehouse, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Warehouse & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Warehouse>;
