import { Document } from 'mongoose';
export type TargetDocument = Target & Document;
export declare class Target {
    year: number;
    month: number;
    revenueTarget: number;
    salesTarget: number;
    notes?: string;
}
export declare const TargetSchema: import("mongoose").Schema<Target, import("mongoose").Model<Target, any, any, any, any, any, Target>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Target, Document<unknown, {}, Target, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Target & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    year?: import("mongoose").SchemaDefinitionProperty<number, Target, Document<unknown, {}, Target, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Target & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    month?: import("mongoose").SchemaDefinitionProperty<number, Target, Document<unknown, {}, Target, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Target & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    revenueTarget?: import("mongoose").SchemaDefinitionProperty<number, Target, Document<unknown, {}, Target, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Target & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    salesTarget?: import("mongoose").SchemaDefinitionProperty<number, Target, Document<unknown, {}, Target, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Target & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, Target, Document<unknown, {}, Target, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Target & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Target>;
