import { MarketerCartsService } from './marketer-carts.service';
import { UpsertMarketerCartDto } from './dto/upsert-marketer-cart.dto';
import { MarketerCartStatus } from './marketer-cart.schema';
export declare class MarketerCartsController {
    private readonly marketerCartsService;
    constructor(marketerCartsService: MarketerCartsService);
    upsert(dto: UpsertMarketerCartDto): Promise<(import("mongoose").Document<unknown, {}, import("./marketer-cart.schema").MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer-cart.schema").MarketerCart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | {
        success: boolean;
    } | null>;
    findAll(marketerId?: string, customerPhone?: string, status?: MarketerCartStatus): Promise<(import("mongoose").Document<unknown, {}, import("./marketer-cart.schema").MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer-cart.schema").MarketerCart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./marketer-cart.schema").MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer-cart.schema").MarketerCart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    convert(id: string): Promise<import("mongoose").Document<unknown, {}, import("./marketer-cart.schema").MarketerCartDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer-cart.schema").MarketerCart & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
