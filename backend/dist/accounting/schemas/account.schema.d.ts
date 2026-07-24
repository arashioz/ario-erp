import { Document, Types } from 'mongoose';
export type AccountDocument = Account & Document;
export declare enum AccountType {
    ASSET = "asset",
    LIABILITY = "liability",
    EQUITY = "equity",
    REVENUE = "revenue",
    EXPENSE = "expense"
}
export declare class Account {
    code: string;
    name: string;
    type: AccountType;
    parent?: Types.ObjectId | null;
    level: number;
    isActive: boolean;
    description?: string;
    balance: number;
}
export declare const AccountSchema: import("mongoose").Schema<Account, import("mongoose").Model<Account, any, any, any, any, any, Account>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Account, Document<unknown, {}, Account, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    code?: import("mongoose").SchemaDefinitionProperty<string, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<AccountType, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    parent?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    level?: import("mongoose").SchemaDefinitionProperty<number, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    balance?: import("mongoose").SchemaDefinitionProperty<number, Account, Document<unknown, {}, Account, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Account & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Account>;
