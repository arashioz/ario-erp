import { Document, Types } from 'mongoose';
export type MoodianSubmissionDocument = MoodianSubmission & Document;
export declare enum MoodianSubmissionStatus {
    QUEUED = "queued",
    PENDING = "pending",
    SUBMITTED = "submitted",
    ACCEPTED = "accepted",
    REJECTED = "rejected",
    FAILED = "failed"
}
export declare class MoodianSubmission {
    officialInvoiceId: Types.ObjectId;
    invoiceNumber?: string;
    status: MoodianSubmissionStatus;
    attempts: number;
    maxAttempts: number;
    nextRetryAt?: Date;
    lastAttemptAt?: Date;
    externalUid?: string;
    taxId?: string;
    requestPayload?: Record<string, unknown>;
    responsePayload?: Record<string, unknown>;
    lastError?: string;
    isDeleted: boolean;
    deletedAt?: Date;
}
export declare const MoodianSubmissionSchema: import("mongoose").Schema<MoodianSubmission, import("mongoose").Model<MoodianSubmission, any, any, any, any, any, MoodianSubmission>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    officialInvoiceId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    invoiceNumber?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<MoodianSubmissionStatus, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    attempts?: import("mongoose").SchemaDefinitionProperty<number, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    maxAttempts?: import("mongoose").SchemaDefinitionProperty<number, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    nextRetryAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastAttemptAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    externalUid?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    taxId?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    requestPayload?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown> | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    responsePayload?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown> | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastError?: import("mongoose").SchemaDefinitionProperty<string | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deletedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, MoodianSubmission, Document<unknown, {}, MoodianSubmission, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MoodianSubmission & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, MoodianSubmission>;
