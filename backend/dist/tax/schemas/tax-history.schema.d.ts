import { Document, Types } from 'mongoose';
export type TaxHistoryDocument = TaxHistory & Document;
export declare enum TaxHistoryKind {
    CALCULATION = "calculation",
    SETTINGS_CHANGE = "settings_change",
    REPORT = "report",
    FISCAL_CLOSE = "fiscal_close"
}
export declare class TaxHistory {
    kind: TaxHistoryKind;
    title?: string;
    payload: Record<string, unknown>;
    actorId?: Types.ObjectId;
    actorName?: string;
    isDeleted: boolean;
    deletedAt?: Date;
}
export declare const TaxHistorySchema: import("mongoose").Schema<TaxHistory, import("mongoose").Model<TaxHistory, any, any, any, any, any, TaxHistory>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, TaxHistory, Document<unknown, {}, TaxHistory, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    kind?: import("mongoose").SchemaDefinitionProperty<TaxHistoryKind, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string | undefined, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    payload?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown>, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    actorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    actorName?: import("mongoose").SchemaDefinitionProperty<string | undefined, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deletedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, TaxHistory, Document<unknown, {}, TaxHistory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxHistory & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, TaxHistory>;
