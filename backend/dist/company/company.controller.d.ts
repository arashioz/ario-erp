import { CompanyService } from './company.service';
import { UpdateCompanyDto } from './dto/update-company.dto';
export declare class CompanyController {
    private readonly companyService;
    constructor(companyService: CompanyService);
    get(): Promise<import("./company.schema").CompanyProfile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(dto: UpdateCompanyDto): Promise<import("mongoose").Document<unknown, {}, import("./company.schema").CompanyProfileDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./company.schema").CompanyProfile & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
