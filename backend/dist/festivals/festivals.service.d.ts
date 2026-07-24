import { Model } from 'mongoose';
import { Festival, FestivalDocument } from './festival.schema';
import { CreateFestivalDto, UpdateFestivalDto } from './dto/festival.dto';
export declare class FestivalsService {
    private festivalModel;
    constructor(festivalModel: Model<FestivalDocument>);
    private validate;
    create(dto: CreateFestivalDto): Promise<import("mongoose").Document<unknown, {}, FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(opts?: {
        activeOnly?: boolean;
        currentOnly?: boolean;
    }): Promise<(import("mongoose").Document<unknown, {}, FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateFestivalDto): Promise<import("mongoose").Document<unknown, {}, FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
    getActiveAt(date?: Date, customerType?: 'retail' | 'wholesale'): Promise<(import("mongoose").Document<unknown, {}, FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
