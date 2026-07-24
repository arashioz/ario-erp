import { Document, Types } from 'mongoose';
import { PricingModel, FixedPriceItem, PackageRule } from '../sales-plans/sales-plan.schema';
export type FestivalDocument = Festival & Document;
export declare class Festival {
    name: string;
    description?: string;
    startDate: Date;
    endDate: Date;
    pricingModel: PricingModel;
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent: number;
    fixedPrices: FixedPriceItem[];
    packageRules: PackageRule[];
    customerType: 'retail' | 'wholesale' | 'both';
    priority: number;
    isActive: boolean;
    linkedSalesPlan?: Types.ObjectId;
}
export declare const FestivalSchema: import("mongoose").Schema<Festival, import("mongoose").Model<Festival, any, any, any, any, any, Festival>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Festival, Document<unknown, {}, Festival, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    startDate?: import("mongoose").SchemaDefinitionProperty<Date, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    endDate?: import("mongoose").SchemaDefinitionProperty<Date, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    pricingModel?: import("mongoose").SchemaDefinitionProperty<PricingModel, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    wholesalePercentage?: import("mongoose").SchemaDefinitionProperty<number | undefined, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    retailPercentage?: import("mongoose").SchemaDefinitionProperty<number | undefined, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    discountPercent?: import("mongoose").SchemaDefinitionProperty<number, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    fixedPrices?: import("mongoose").SchemaDefinitionProperty<FixedPriceItem[], Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    packageRules?: import("mongoose").SchemaDefinitionProperty<PackageRule[], Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerType?: import("mongoose").SchemaDefinitionProperty<"retail" | "wholesale" | "both", Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    priority?: import("mongoose").SchemaDefinitionProperty<number, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    linkedSalesPlan?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, Festival, Document<unknown, {}, Festival, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Festival & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Festival>;
