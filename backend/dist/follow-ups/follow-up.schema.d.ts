import { Document, Types } from 'mongoose';
export type FollowUpDocument = FollowUp & Document;
export declare class FollowUp {
    customer: Types.ObjectId;
    marketer?: Types.ObjectId;
    done: boolean;
    notes: string;
    doneAt?: Date;
    lastContactAt?: Date;
    remindAt?: Date;
}
export declare const FollowUpSchema: import("mongoose").Schema<FollowUp, import("mongoose").Model<FollowUp, any, any, any, any, any, FollowUp>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FollowUp, Document<unknown, {}, FollowUp, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    marketer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    done?: import("mongoose").SchemaDefinitionProperty<boolean, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    doneAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastContactAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    remindAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, FollowUp, Document<unknown, {}, FollowUp, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FollowUp & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, FollowUp>;
