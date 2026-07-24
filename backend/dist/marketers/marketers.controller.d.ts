import { MarketersService } from './marketers.service';
import { CreateMarketerDto, LoginMarketerDto } from './dto/create-marketer.dto';
export declare class MarketersController {
    private readonly marketersService;
    constructor(marketersService: MarketersService);
    create(createMarketerDto: CreateMarketerDto): Promise<import("mongoose").Document<unknown, {}, import("./marketer.schema").MarketerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer.schema").Marketer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    login(loginMarketerDto: LoginMarketerDto): Promise<{
        name: string;
        phone: string;
        isActive: boolean;
        monthlyRevenueTarget: number;
        _id: import("mongoose").Types.ObjectId;
        $locals: Record<string, unknown>;
        $op: "save" | "validate" | "remove" | null;
        $where: Record<string, unknown>;
        baseModelName?: string;
        collection: import("mongoose").Collection;
        db: import("mongoose").Connection;
        errors?: import("mongoose").Error.ValidationError;
        isNew: boolean;
        schema: import("mongoose").Schema;
        __v: number;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./marketer.schema").MarketerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer.schema").Marketer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findByPhone(phone: string): Promise<(import("mongoose").Document<unknown, {}, import("./marketer.schema").MarketerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer.schema").Marketer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./marketer.schema").MarketerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer.schema").Marketer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updateDto: Partial<CreateMarketerDto>): Promise<import("mongoose").Document<unknown, {}, import("./marketer.schema").MarketerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer.schema").Marketer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("./marketer.schema").MarketerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./marketer.schema").Marketer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
