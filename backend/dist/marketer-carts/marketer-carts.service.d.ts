import { Model, Types } from 'mongoose';
import { MarketerCart, MarketerCartDocument, MarketerCartStatus } from './marketer-cart.schema';
import { UpsertMarketerCartDto } from './dto/upsert-marketer-cart.dto';
export declare class MarketerCartsService {
    private cartModel;
    constructor(cartModel: Model<MarketerCartDocument>);
    upsert(dto: UpsertMarketerCartDto): Promise<(import("mongoose").Document<unknown, {}, MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & MarketerCart & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | {
        success: boolean;
    } | null>;
    findAll(query: {
        marketerId?: string;
        customerPhone?: string;
        status?: MarketerCartStatus;
    }): Promise<(import("mongoose").Document<unknown, {}, MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & MarketerCart & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & MarketerCart & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    markConverted(marketerId: string, customerPhone?: string): Promise<void>;
    markStaleAbandoned(): Promise<void>;
}
