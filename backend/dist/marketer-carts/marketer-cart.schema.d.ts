import { Document, Types } from 'mongoose';
export type MarketerCartDocument = MarketerCart & Document;
export declare enum MarketerCartStatus {
    ACTIVE = "active",
    ABANDONED = "abandoned",
    CONVERTED = "converted"
}
export interface MarketerCartItem {
    productId: Types.ObjectId;
    productName: string;
    quantity: number;
    unitPrice?: number;
    image?: string;
}
export declare class MarketerCart {
    marketer: Types.ObjectId;
    customerPhone?: string;
    customerName?: string;
    customer?: Types.ObjectId;
    saleType: string;
    items: MarketerCartItem[];
    totalAmount: number;
    status: MarketerCartStatus;
    notes?: string;
    address?: string;
    coords?: {
        lat: number;
        lng: number;
    };
    salesPlan?: string;
    discountPercent?: number;
    lastActivityAt: Date;
}
export declare const MarketerCartSchema: import("mongoose").Schema<MarketerCart, import("mongoose").Model<MarketerCart, any, any, any, any, any, MarketerCart>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MarketerCart, Document<unknown, {}, MarketerCart, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    marketer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerPhone?: import("mongoose").SchemaDefinitionProperty<string | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerName?: import("mongoose").SchemaDefinitionProperty<string | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customer?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    saleType?: import("mongoose").SchemaDefinitionProperty<string, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    items?: import("mongoose").SchemaDefinitionProperty<MarketerCartItem[], MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalAmount?: import("mongoose").SchemaDefinitionProperty<number, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<MarketerCartStatus, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    coords?: import("mongoose").SchemaDefinitionProperty<{
        lat: number;
        lng: number;
    } | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    salesPlan?: import("mongoose").SchemaDefinitionProperty<string | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    discountPercent?: import("mongoose").SchemaDefinitionProperty<number | undefined, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastActivityAt?: import("mongoose").SchemaDefinitionProperty<Date, MarketerCart, Document<unknown, {}, MarketerCart, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MarketerCart & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, MarketerCart>;
