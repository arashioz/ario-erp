import { Document } from 'mongoose';
export type CompanyProfileDocument = CompanyProfile & Document;
export declare class CompanyProfile {
    name: string;
    nameEn?: string;
    nationalId?: string;
    economicCode?: string;
    registrationNumber?: string;
    postalCode?: string;
    address?: string;
    phone?: string;
    fax?: string;
    email?: string;
    website?: string;
    logoUrl?: string;
    defaultCurrency: string;
    defaultVatPercent: number;
    stampNote?: string;
}
export declare const CompanyProfileSchema: import("mongoose").Schema<CompanyProfile, import("mongoose").Model<CompanyProfile, any, any, any, any, any, CompanyProfile>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CompanyProfile, Document<unknown, {}, CompanyProfile, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    nameEn?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    nationalId?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    economicCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    registrationNumber?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    postalCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    fax?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    website?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    logoUrl?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    defaultCurrency?: import("mongoose").SchemaDefinitionProperty<string, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    defaultVatPercent?: import("mongoose").SchemaDefinitionProperty<number, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    stampNote?: import("mongoose").SchemaDefinitionProperty<string | undefined, CompanyProfile, Document<unknown, {}, CompanyProfile, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<CompanyProfile & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, CompanyProfile>;
