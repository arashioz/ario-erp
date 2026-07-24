import { Model } from 'mongoose';
import { StockMovement, StockMovementDocument } from './stock-movement.schema';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { ProductsService } from '../products/products.service';
export declare class StockMovementsService {
    private stockMovementModel;
    private productsService;
    constructor(stockMovementModel: Model<StockMovementDocument>, productsService: ProductsService);
    create(createStockMovementDto: CreateStockMovementDto): Promise<import("mongoose").Document<unknown, {}, StockMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & StockMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(product?: string, warehouse?: string, type?: string): Promise<(import("mongoose").Document<unknown, {}, StockMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & StockMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, StockMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & StockMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
