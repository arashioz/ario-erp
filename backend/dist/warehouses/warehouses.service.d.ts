import { Model } from 'mongoose';
import { Warehouse, WarehouseDocument } from './warehouse.schema';
import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/create-warehouse.dto';
export declare class WarehousesService {
    private warehouseModel;
    constructor(warehouseModel: Model<WarehouseDocument>);
    create(createWarehouseDto: CreateWarehouseDto): Promise<import("mongoose").Document<unknown, {}, WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updateWarehouseDto: UpdateWarehouseDto): Promise<import("mongoose").Document<unknown, {}, WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, WarehouseDocument, {}, import("mongoose").DefaultSchemaOptions> & Warehouse & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
