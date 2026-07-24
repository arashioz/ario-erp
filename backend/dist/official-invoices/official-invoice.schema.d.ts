import { Document, Types } from 'mongoose';
export type OfficialInvoiceDocument = OfficialInvoice & Document;
export declare enum OfficialInvoiceStatus {
    DRAFT = "draft",
    ISSUED = "issued",
    PAID = "paid",
    PENDING = "pending",
    CANCELLED = "cancelled",
    RETURNED = "returned",
    ARCHIVED = "archived"
}
export interface OfficialInvoiceItem {
    product?: Types.ObjectId;
    productName: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    discount: number;
    taxPercent: number;
    taxAmount: number;
    vatPercent: number;
    vatAmount: number;
    lineTotal: number;
}
export declare class OfficialInvoice {
    invoiceNumber: string;
    sequentialNumber: number;
    fiscalYear: string;
    invoiceDate: Date;
    dueDate?: Date;
    status: OfficialInvoiceStatus;
    customer?: Types.ObjectId;
    customerName: string;
    customerNationalId?: string;
    customerEconomicCode?: string;
    customerPostalCode?: string;
    customerAddress?: string;
    customerPhone?: string;
    companyName?: string;
    companyNationalId?: string;
    companyEconomicCode?: string;
    companyPostalCode?: string;
    companyAddress?: string;
    companyPhone?: string;
    items: OfficialInvoiceItem[];
    subtotal: number;
    discountTotal: number;
    taxTotal: number;
    vatTotal: number;
    shippingCost: number;
    finalAmount: number;
    currency: string;
    notes?: string;
    attachments: string[];
    proformaId?: Types.ObjectId;
    saleInvoiceId?: Types.ObjectId;
    moodianSubmissionId?: Types.ObjectId;
    moodianStatus?: string;
    qrPayload?: string;
    accountingPosted: boolean;
    createdBy?: Types.ObjectId;
    issuedBy?: Types.ObjectId;
    cancelledBy?: Types.ObjectId;
    issuedAt?: Date;
    cancelledAt?: Date;
    isDeleted: boolean;
    deletedAt?: Date;
}
export declare const OfficialInvoiceSchema: import("mongoose").Schema<OfficialInvoice, import("mongoose").Model<OfficialInvoice, any, any, any, any, any, OfficialInvoice>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    invoiceNumber?: import("mongoose").SchemaDefinitionProperty<string, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    sequentialNumber?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    fiscalYear?: import("mongoose").SchemaDefinitionProperty<string, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    invoiceDate?: import("mongoose").SchemaDefinitionProperty<Date, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    dueDate?: import("mongoose").SchemaDefinitionProperty<Date | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<OfficialInvoiceStatus, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerName?: import("mongoose").SchemaDefinitionProperty<string, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerNationalId?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerEconomicCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerPostalCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerAddress?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerPhone?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    companyName?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    companyNationalId?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    companyEconomicCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    companyPostalCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    companyAddress?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    companyPhone?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    items?: import("mongoose").SchemaDefinitionProperty<OfficialInvoiceItem[], OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    subtotal?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    discountTotal?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    taxTotal?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vatTotal?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    shippingCost?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    finalAmount?: import("mongoose").SchemaDefinitionProperty<number, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    currency?: import("mongoose").SchemaDefinitionProperty<string, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    attachments?: import("mongoose").SchemaDefinitionProperty<string[], OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    proformaId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    saleInvoiceId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    moodianSubmissionId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    moodianStatus?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    qrPayload?: import("mongoose").SchemaDefinitionProperty<string | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    accountingPosted?: import("mongoose").SchemaDefinitionProperty<boolean, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    issuedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cancelledBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    issuedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cancelledAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deletedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, OfficialInvoice, Document<unknown, {}, OfficialInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<OfficialInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, OfficialInvoice>;
