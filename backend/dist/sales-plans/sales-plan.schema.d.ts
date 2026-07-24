import { Document, Types } from 'mongoose';
export type SalesPlanDocument = SalesPlan & Document;
export declare enum PricingModel {
    FIXED = "fixed",
    PERCENTAGE = "percentage",
    PACKAGE = "package"
}
export declare class FixedPriceItem {
    product: Types.ObjectId;
    wholesalePrice?: number;
    retailPrice?: number;
}
export declare class PackageRuleItem {
    product: Types.ObjectId;
    minQuantity: number;
}
export declare class PackageRule {
    name: string;
    items: PackageRuleItem[];
    discountPercent?: number;
    fixedPackagePrice?: number;
}
export declare class SalesPlan {
    name: string;
    description?: string;
    pricingModel: PricingModel;
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent: number;
    fixedPrices: FixedPriceItem[];
    packageRules: PackageRule[];
    customerType: 'retail' | 'wholesale' | 'both';
    isActive: boolean;
    isSuggested: boolean;
    suggestionReason?: string;
}
export declare const SalesPlanSchema: import("mongoose").Schema<SalesPlan, import("mongoose").Model<SalesPlan, any, any, any, any, any, SalesPlan>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SalesPlan, Document<unknown, {}, SalesPlan, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string | undefined, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    pricingModel?: import("mongoose").SchemaDefinitionProperty<PricingModel, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    wholesalePercentage?: import("mongoose").SchemaDefinitionProperty<number | undefined, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    retailPercentage?: import("mongoose").SchemaDefinitionProperty<number | undefined, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    discountPercent?: import("mongoose").SchemaDefinitionProperty<number, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    fixedPrices?: import("mongoose").SchemaDefinitionProperty<FixedPriceItem[], SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    packageRules?: import("mongoose").SchemaDefinitionProperty<PackageRule[], SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    customerType?: import("mongoose").SchemaDefinitionProperty<"retail" | "wholesale" | "both", SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isSuggested?: import("mongoose").SchemaDefinitionProperty<boolean, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    suggestionReason?: import("mongoose").SchemaDefinitionProperty<string | undefined, SalesPlan, Document<unknown, {}, SalesPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SalesPlan & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, SalesPlan>;
