import { Document, Types } from 'mongoose';
export type ReminderDocument = Reminder & Document;
export declare class Reminder {
    title: string;
    body: string;
    remindAt: Date;
    done: boolean;
    doneAt?: Date;
    customer?: Types.ObjectId;
    customerName?: string;
    customerPhone?: string;
    kind: string;
}
export declare const ReminderSchema: import("mongoose").Schema<Reminder, import("mongoose").Model<Reminder, any, any, any, any, any, Reminder>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Reminder, Document<unknown, {}, Reminder, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    body?: import("mongoose").SchemaDefinitionProperty<string, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    remindAt?: import("mongoose").SchemaDefinitionProperty<Date, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    done?: import("mongoose").SchemaDefinitionProperty<boolean, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    doneAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerName?: import("mongoose").SchemaDefinitionProperty<string | undefined, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerPhone?: import("mongoose").SchemaDefinitionProperty<string | undefined, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    kind?: import("mongoose").SchemaDefinitionProperty<string, Reminder, Document<unknown, {}, Reminder, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Reminder & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Reminder>;
