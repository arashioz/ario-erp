import { Document, Types } from 'mongoose';
export type MoodianLogDocument = MoodianLog & Document;
export declare enum MoodianLogKind {
    TRANSMISSION = "transmission",
    ERROR = "error",
    RETRY = "retry",
    WEBHOOK = "webhook",
    CONFIG = "config"
}
export declare class MoodianLog {
    kind: MoodianLogKind;
    submissionId?: Types.ObjectId;
    message: string;
    details?: Record<string, unknown>;
}
export declare const MoodianLogSchema: import("mongoose").Schema<MoodianLog, import("mongoose").Model<MoodianLog, any, any, any, any, any, MoodianLog>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MoodianLog, Document<unknown, {}, MoodianLog, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<MoodianLog & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    kind?: import("mongoose").SchemaDefinitionProperty<MoodianLogKind, MoodianLog, Document<unknown, {}, MoodianLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    submissionId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, MoodianLog, Document<unknown, {}, MoodianLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, MoodianLog, Document<unknown, {}, MoodianLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    details?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown> | undefined, MoodianLog, Document<unknown, {}, MoodianLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, MoodianLog>;
