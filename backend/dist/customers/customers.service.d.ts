import { Model } from 'mongoose';
import { Customer, CustomerDocument } from './customer.schema';
import { CreateCustomerDto, UpdateCustomerDto } from './dto/create-customer.dto';
export declare class CustomersService {
    private customerModel;
    constructor(customerModel: Model<CustomerDocument>);
    registerWholesale(body: {
        phone: string;
        name?: string;
        company?: string;
        city?: string;
        address?: string;
        notes?: string;
    }): Promise<import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    ensureWalkInRetail(): Promise<import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    create(createCustomerDto: CreateCustomerDto): Promise<import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(search?: string): Promise<(import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findByPhone(phone: string): Promise<(import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    update(id: string, updateCustomerDto: UpdateCustomerDto): Promise<import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
