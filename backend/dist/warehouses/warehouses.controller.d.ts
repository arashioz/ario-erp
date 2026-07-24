import { WarehousesService } from './warehouses.service';
import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/create-warehouse.dto';
export declare class WarehousesController {
    private readonly warehousesService;
    constructor(warehousesService: WarehousesService);
    create(createWarehouseDto: CreateWarehouseDto): Promise<import("mongoose").Document<unknown, {}, import("./warehouse.schema").WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./warehouse.schema").Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, import("./warehouse.schema").WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./warehouse.schema").Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./warehouse.schema").WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./warehouse.schema").Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updateWarehouseDto: UpdateWarehouseDto): Promise<import("mongoose").Document<unknown, {}, import("./warehouse.schema").WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./warehouse.schema").Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("./warehouse.schema").WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./warehouse.schema").Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
