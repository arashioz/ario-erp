import { Document, Types } from 'mongoose';
export declare enum MovementType {
    PURCHASE = "purchase",
    SALE = "sale",
    TRANSFER = "transfer",
    ADJUSTMENT = "adjustment",
    RETURN = "return"
}
export type StockMovementDocument = StockMovement & Document;
export declare class StockMovement {
    product: Types.ObjectId;
    type: MovementType;
    quantity: number;
    remainingStock: number;
    warehouse: Types.ObjectId;
    referenceId?: Types.ObjectId;
    note: string;
    createdBy?: Types.ObjectId;
}
export declare const StockMovementSchema: import("mongoose").Schema<StockMovement, import("mongoose").Model<StockMovement, any, any, any, any, any, StockMovement>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, StockMovement, Document<unknown, {}, StockMovement, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    product?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<MovementType, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    quantity?: import("mongoose").SchemaDefinitionProperty<number, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    remainingStock?: import("mongoose").SchemaDefinitionProperty<number, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    warehouse?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    referenceId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    note?: import("mongoose").SchemaDefinitionProperty<string, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, StockMovement, Document<unknown, {}, StockMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<StockMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, StockMovement>;
