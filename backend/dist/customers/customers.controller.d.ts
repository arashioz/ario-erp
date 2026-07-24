import { CustomersService } from './customers.service';
import { CustomerGradingService } from './customer-grading.service';
import { CreateCustomerDto, UpdateCustomerDto } from './dto/create-customer.dto';
export declare class CustomersController {
    private readonly customersService;
    private readonly customerGradingService;
    constructor(customersService: CustomersService, customerGradingService: CustomerGradingService);
    create(createCustomerDto: CreateCustomerDto): Promise<import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    registerWholesale(body: {
        phone: string;
        name?: string;
        company?: string;
        city?: string;
        address?: string;
        notes?: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findByPhone(phone: string): Promise<(import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    recalculateAllGrades(): Promise<{
        updated: number;
    }>;
    recalculateGrade(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updateCustomerDto: UpdateCustomerDto): Promise<import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, import("./customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
