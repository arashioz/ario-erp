import { Document, Types } from 'mongoose';
import { DocStatus } from './expense.schema';
export type JournalEntryDocument = JournalEntry & Document;
export declare class JournalLine {
    account: Types.ObjectId;
    debit: number;
    credit: number;
    description?: string;
}
export declare class JournalEntry {
    journalNumber: string;
    date: Date;
    description?: string;
    lines: JournalLine[];
    status: DocStatus;
    totalDebit: number;
    totalCredit: number;
}
export declare const JournalEntrySchema: import("mongoose").Schema<JournalEntry, import("mongoose").Model<JournalEntry, any, any, any, any, any, JournalEntry>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, JournalEntry, Document<unknown, {}, JournalEntry, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    journalNumber?: import("mongoose").SchemaDefinitionProperty<string, JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lines?: import("mongoose").SchemaDefinitionProperty<JournalLine[], JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<DocStatus, JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalDebit?: import("mongoose").SchemaDefinitionProperty<number, JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalCredit?: import("mongoose").SchemaDefinitionProperty<number, JournalEntry, Document<unknown, {}, JournalEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<JournalEntry & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, JournalEntry>;
