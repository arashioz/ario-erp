import { Document, Types } from 'mongoose';
export type BankAccountDocument = BankAccount & Document;
export declare class BankAccount {
    name: string;
    bankName: string;
    iban?: string;
    cardNumber?: string;
    accountNumber?: string;
    openingBalance: number;
    currentBalance: number;
    account?: Types.ObjectId;
    isActive: boolean;
    notes?: string;
}
export declare const BankAccountSchema: import("mongoose").Schema<BankAccount, import("mongoose").Model<BankAccount, any, any, any, any, any, BankAccount>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, BankAccount, Document<unknown, {}, BankAccount, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bankName?: import("mongoose").SchemaDefinitionProperty<string, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    iban?: import("mongoose").SchemaDefinitionProperty<string | undefined, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cardNumber?: import("mongoose").SchemaDefinitionProperty<string | undefined, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    accountNumber?: import("mongoose").SchemaDefinitionProperty<string | undefined, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    openingBalance?: import("mongoose").SchemaDefinitionProperty<number, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    currentBalance?: import("mongoose").SchemaDefinitionProperty<number, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    account?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, BankAccount, Document<unknown, {}, BankAccount, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<BankAccount & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, BankAccount>;
