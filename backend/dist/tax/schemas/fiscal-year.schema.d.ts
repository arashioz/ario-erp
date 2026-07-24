import { Document } from 'mongoose';
export type FiscalYearDocument = FiscalYear & Document;
export declare enum FiscalYearStatus {
    OPEN = "open",
    CLOSED = "closed"
}
export declare class FiscalYear {
    code: string;
    title: string;
    startDate: Date;
    endDate: Date;
    status: FiscalYearStatus;
    isCurrent: boolean;
    isDeleted: boolean;
    deletedAt?: Date;
}
export declare const FiscalYearSchema: import("mongoose").Schema<FiscalYear, import("mongoose").Model<FiscalYear, any, any, any, any, any, FiscalYear>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FiscalYear, Document<unknown, {}, FiscalYear, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    code?: import("mongoose").SchemaDefinitionProperty<string, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    startDate?: import("mongoose").SchemaDefinitionProperty<Date, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    endDate?: import("mongoose").SchemaDefinitionProperty<Date, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<FiscalYearStatus, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isCurrent?: import("mongoose").SchemaDefinitionProperty<boolean, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deletedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, FiscalYear, Document<unknown, {}, FiscalYear, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FiscalYear & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, FiscalYear>;
