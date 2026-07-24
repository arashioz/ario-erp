import { StockMovementsService } from './stock-movement.service';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
export declare class StockMovementsController {
    private readonly stockMovementsService;
    constructor(stockMovementsService: StockMovementsService);
    create(createStockMovementDto: CreateStockMovementDto): Promise<import("mongoose").Document<unknown, {}, import("./stock-movement.schema").StockMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./stock-movement.schema").StockMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(product?: string, warehouse?: string, type?: string): Promise<(import("mongoose").Document<unknown, {}, import("./stock-movement.schema").StockMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./stock-movement.schema").StockMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./stock-movement.schema").StockMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./stock-movement.schema").StockMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
