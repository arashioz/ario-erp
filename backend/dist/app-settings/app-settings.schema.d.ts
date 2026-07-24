import { Document } from 'mongoose';
export type AppSettingsDocument = AppSettings & Document;
export declare class AppSettings {
    deletePassword: string;
    editPurchasePassword: string;
    autoGradeEnabled: boolean;
    goldenMinInvoiceCount: number;
    goldenMinTotalAmount: number;
    goldenMinPaidInvoices: number;
}
export declare const AppSettingsSchema: import("mongoose").Schema<AppSettings, import("mongoose").Model<AppSettings, any, any, any, any, any, AppSettings>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, AppSettings, Document<unknown, {}, AppSettings, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    deletePassword?: import("mongoose").SchemaDefinitionProperty<string, AppSettings, Document<unknown, {}, AppSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    editPurchasePassword?: import("mongoose").SchemaDefinitionProperty<string, AppSettings, Document<unknown, {}, AppSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    autoGradeEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, AppSettings, Document<unknown, {}, AppSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    goldenMinInvoiceCount?: import("mongoose").SchemaDefinitionProperty<number, AppSettings, Document<unknown, {}, AppSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    goldenMinTotalAmount?: import("mongoose").SchemaDefinitionProperty<number, AppSettings, Document<unknown, {}, AppSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    goldenMinPaidInvoices?: import("mongoose").SchemaDefinitionProperty<number, AppSettings, Document<unknown, {}, AppSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<AppSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, AppSettings>;
