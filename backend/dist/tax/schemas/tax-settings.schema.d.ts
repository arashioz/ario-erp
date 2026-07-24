import { Document } from 'mongoose';
export type TaxSettingsDocument = TaxSettings & Document;
export declare class TaxSettings {
    vatPercent: number;
    otherTaxPercent: number;
    vatEnabled: boolean;
    pricesIncludeVat: boolean;
    vatPayableAccountCode: string;
    vatReceivableAccountCode: string;
    taxOfficeCode?: string;
    taxFileNumber?: string;
    notes?: string;
}
export declare const TaxSettingsSchema: import("mongoose").Schema<TaxSettings, import("mongoose").Model<TaxSettings, any, any, any, any, any, TaxSettings>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, TaxSettings, Document<unknown, {}, TaxSettings, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    vatPercent?: import("mongoose").SchemaDefinitionProperty<number, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    otherTaxPercent?: import("mongoose").SchemaDefinitionProperty<number, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vatEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    pricesIncludeVat?: import("mongoose").SchemaDefinitionProperty<boolean, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vatPayableAccountCode?: import("mongoose").SchemaDefinitionProperty<string, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vatReceivableAccountCode?: import("mongoose").SchemaDefinitionProperty<string, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    taxOfficeCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    taxFileNumber?: import("mongoose").SchemaDefinitionProperty<string | undefined, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, TaxSettings, Document<unknown, {}, TaxSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TaxSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, TaxSettings>;
