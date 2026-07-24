import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { CompanyProfile, CompanyProfileDocument } from './company.schema';
import { UpdateCompanyDto } from './dto/update-company.dto';
export declare class CompanyService implements OnModuleInit {
    private readonly companyModel;
    constructor(companyModel: Model<CompanyProfileDocument>);
    onModuleInit(): Promise<void>;
    get(): Promise<CompanyProfile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(dto: UpdateCompanyDto): Promise<import("mongoose").Document<unknown, {}, CompanyProfileDocument, {}, import("mongoose").DefaultSchemaOptions> & CompanyProfile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
