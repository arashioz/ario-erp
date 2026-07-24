import { FestivalsService } from './festivals.service';
import { CreateFestivalDto, UpdateFestivalDto } from './dto/festival.dto';
export declare class FestivalsController {
    private readonly festivalsService;
    constructor(festivalsService: FestivalsService);
    create(dto: CreateFestivalDto): Promise<import("mongoose").Document<unknown, {}, import("./festival.schema").FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./festival.schema").Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(active?: string, current?: string): Promise<(import("mongoose").Document<unknown, {}, import("./festival.schema").FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./festival.schema").Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    active(customerType?: 'retail' | 'wholesale'): Promise<(import("mongoose").Document<unknown, {}, import("./festival.schema").FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./festival.schema").Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./festival.schema").FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./festival.schema").Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: UpdateFestivalDto): Promise<import("mongoose").Document<unknown, {}, import("./festival.schema").FestivalDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./festival.schema").Festival & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
