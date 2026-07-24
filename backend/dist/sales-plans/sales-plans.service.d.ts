import { Model, Types } from 'mongoose';
import { SalesPlan, SalesPlanDocument, PricingModel } from './sales-plan.schema';
import { CreateSalesPlanDto, UpdateSalesPlanDto } from './dto/sales-plan.dto';
import { SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
import { ProductDocument } from '../products/product.schema';
import { CustomerDocument } from '../customers/customer.schema';
export declare class SalesPlansService {
    private salesPlanModel;
    private saleInvoiceModel;
    private productModel;
    private customerModel;
    constructor(salesPlanModel: Model<SalesPlanDocument>, saleInvoiceModel: Model<SaleInvoiceDocument>, productModel: Model<ProductDocument>, customerModel: Model<CustomerDocument>);
    private validateDto;
    create(dto: CreateSalesPlanDto): Promise<import("mongoose").Document<unknown, {}, SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & SalesPlan & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(activeOnly?: boolean): Promise<(import("mongoose").Document<unknown, {}, SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & SalesPlan & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & SalesPlan & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateSalesPlanDto): Promise<import("mongoose").Document<unknown, {}, SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & SalesPlan & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
    suggestPlans(customerId?: string): Promise<{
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
            pricingModel: PricingModel;
            wholesalePercentage?: number;
            retailPercentage?: number;
            discountPercent?: number;
            fixedPrices?: Array<{
                product: string;
                wholesalePrice?: number;
                retailPrice?: number;
            }>;
            packageRules?: Array<{
                name: string;
                items: Array<{
                    product: string;
                    minQuantity: number;
                }>;
                discountPercent: number;
            }>;
            customerType: "retail" | "wholesale" | "both";
            suggestionReason: string;
            isSuggested: true;
        }[];
    }>;
    acceptSuggestion(dto: CreateSalesPlanDto): Promise<import("mongoose").Document<unknown, {}, SalesPlanDocument, {}, import("mongoose").DefaultSchemaOptions> & SalesPlan & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
