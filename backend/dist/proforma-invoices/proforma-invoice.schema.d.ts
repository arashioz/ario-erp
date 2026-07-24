import { Document, Types } from 'mongoose';
export type ProformaInvoiceDocument = ProformaInvoice & Document;
export declare enum ProformaStatus {
    DRAFT = "draft",
    SENT = "sent",
    ACCEPTED = "accepted",
    REJECTED = "rejected",
    CONVERTED = "converted",
    EXPIRED = "expired",
    CANCELLED = "cancelled"
}
export interface ProformaItem {
    product?: Types.ObjectId;
    productName: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    discount: number;
    vatPercent: number;
    vatAmount: number;
    lineTotal: number;
}
export declare class ProformaInvoice {
    proformaNumber: string;
    date: Date;
    validUntil?: Date;
    status: ProformaStatus;
    customer?: Types.ObjectId;
    customerName: string;
    customerPhone?: string;
    customerAddress?: string;
    customerNationalId?: string;
    customerEconomicCode?: string;
    items: ProformaItem[];
    subtotal: number;
    discountTotal: number;
    vatTotal: number;
    shippingCost: number;
    finalAmount: number;
    currency: string;
    notes?: string;
    convertedOfficialInvoiceId?: Types.ObjectId;
    isDeleted: boolean;
    deletedAt?: Date;
}
export declare const ProformaInvoiceSchema: import("mongoose").Schema<ProformaInvoice, import("mongoose").Model<ProformaInvoice, any, any, any, any, any, ProformaInvoice>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    proformaNumber?: import("mongoose").SchemaDefinitionProperty<string, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    validUntil?: import("mongoose").SchemaDefinitionProperty<Date | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<ProformaStatus, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerName?: import("mongoose").SchemaDefinitionProperty<string, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerPhone?: import("mongoose").SchemaDefinitionProperty<string | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerAddress?: import("mongoose").SchemaDefinitionProperty<string | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerNationalId?: import("mongoose").SchemaDefinitionProperty<string | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerEconomicCode?: import("mongoose").SchemaDefinitionProperty<string | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    items?: import("mongoose").SchemaDefinitionProperty<ProformaItem[], ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    subtotal?: import("mongoose").SchemaDefinitionProperty<number, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    discountTotal?: import("mongoose").SchemaDefinitionProperty<number, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vatTotal?: import("mongoose").SchemaDefinitionProperty<number, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    shippingCost?: import("mongoose").SchemaDefinitionProperty<number, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    finalAmount?: import("mongoose").SchemaDefinitionProperty<number, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    currency?: import("mongoose").SchemaDefinitionProperty<string, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    convertedOfficialInvoiceId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deletedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, ProformaInvoice, Document<unknown, {}, ProformaInvoice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<ProformaInvoice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, ProformaInvoice>;
