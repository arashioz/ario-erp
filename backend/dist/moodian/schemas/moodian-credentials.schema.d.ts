import { Document } from 'mongoose';
export type MoodianCredentialsDocument = MoodianCredentials & Document;
export declare class MoodianCredentials {
    key: string;
    clientIdEncrypted?: string;
    clientSecretEncrypted?: string;
    apiTokenEncrypted?: string;
    certificatePemEncrypted?: string;
    privateKeyEncrypted?: string;
    apiBaseUrl: string;
    submitPath: string;
    inquiryPath: string;
    sandbox: boolean;
    enabled: boolean;
    notes?: string;
}
export declare const MoodianCredentialsSchema: import("mongoose").Schema<MoodianCredentials, import("mongoose").Model<MoodianCredentials, any, any, any, any, any, MoodianCredentials>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    key?: import("mongoose").SchemaDefinitionProperty<string, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    clientIdEncrypted?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    clientSecretEncrypted?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    apiTokenEncrypted?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    certificatePemEncrypted?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    privateKeyEncrypted?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    apiBaseUrl?: import("mongoose").SchemaDefinitionProperty<string, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    submitPath?: import("mongoose").SchemaDefinitionProperty<string, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    inquiryPath?: import("mongoose").SchemaDefinitionProperty<string, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    sandbox?: import("mongoose").SchemaDefinitionProperty<boolean, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    enabled?: import("mongoose").SchemaDefinitionProperty<boolean, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianCredentials, Document<unknown, {}, MoodianCredentials, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianCredentials & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, MoodianCredentials>;
