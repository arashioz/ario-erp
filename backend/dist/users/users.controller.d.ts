import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("../entities/user.schema").User, {}, import("mongoose").DefaultSchemaOptions> & import("../entities/user.schema").User & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    create(createUserDto: {
        name: string;
        email: string;
        age?: number;
    }): Promise<import("mongoose").Document<unknown, {}, import("../entities/user.schema").User, {}, import("mongoose").DefaultSchemaOptions> & import("../entities/user.schema").User & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
