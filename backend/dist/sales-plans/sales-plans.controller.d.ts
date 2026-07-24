import { SalesPlansService } from './sales-plans.service';
import { CreateSalesPlanDto, UpdateSalesPlanDto } from './dto/sales-plan.dto';
export declare class SalesPlansController {
    private readonly salesPlansService;
    constructor(salesPlansService: SalesPlansService);
    create(dto: CreateSalesPlanDto): Promise<import("mongoose").Document<unknown, {}, import("./sales-plan.schema").SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sales-plan.schema").SalesPlan & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(active?: string): Promise<(import("mongoose").Document<unknown, {}, import("./sales-plan.schema").SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sales-plan.schema").SalesPlan & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    suggestions(customerId?: string): Promise<{
        basedOn: string;
        customerId: string | null;
        topProducts: any[];
        coPurchase: {
            a: string;
            b: string;
            aName: string;
            bName: string;
            count: number;
            avgAQty: number;
            avgBQty: number;
            sumA: number;
            sumB: number;
        }[];
        suggestions: {
            name: string;
            description: string;
            pricingModel: import("./sales-plan.schema").PricingModel;
            wholesalePercentage?: number;
            retailPercentage?: number;
            discountPercent?: number;
            fixedPrices?: {
                product: string;
                wholesalePrice?: number;
                retailPrice?: number;
            }[] | undefined;
            packageRules?: {
                name: string;
                items: {
                    product: string;
                    minQuantity: number;
                }[];
                discountPercent: number;
            }[] | undefined;
            customerType: "retail" | "wholesale" | "both";
            suggestionReason: string;
            isSuggested: true;
        }[];
    }>;
    acceptSuggestion(dto: CreateSalesPlanDto): Promise<import("mongoose").Document<unknown, {}, import("./sales-plan.schema").SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sales-plan.schema").SalesPlan & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./sales-plan.schema").SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sales-plan.schema").SalesPlan & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateSalesPlanDto): Promise<import("mongoose").Document<unknown, {}, import("./sales-plan.schema").SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./sales-plan.schema").SalesPlan & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
