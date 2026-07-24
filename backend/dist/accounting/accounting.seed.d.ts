import { AccountType } from './schemas/account.schema';
export declare const DEFAULT_CHART: Array<{
    code: string;
    name: string;
    type: AccountType;
    level: number;
    parentCode?: string;
    description?: string;
}>;
