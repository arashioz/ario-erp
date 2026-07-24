"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_CHART = void 0;
const account_schema_1 = require("./schemas/account.schema");
exports.DEFAULT_CHART = [
    { code: '1000', name: 'دارایی‌ها', type: account_schema_1.AccountType.ASSET, level: 1, description: 'گروه دارایی' },
    { code: '1100', name: 'موجودی نقد و بانک', type: account_schema_1.AccountType.ASSET, level: 2, parentCode: '1000' },
    { code: '1101', name: 'صندوق', type: account_schema_1.AccountType.ASSET, level: 3, parentCode: '1100' },
    { code: '1102', name: 'بانک', type: account_schema_1.AccountType.ASSET, level: 3, parentCode: '1100' },
    { code: '1200', name: 'حساب‌های دریافتنی', type: account_schema_1.AccountType.ASSET, level: 2, parentCode: '1000' },
    { code: '1201', name: 'بدهکاران تجاری', type: account_schema_1.AccountType.ASSET, level: 3, parentCode: '1200' },
    { code: '1300', name: 'موجودی کالا', type: account_schema_1.AccountType.ASSET, level: 2, parentCode: '1000' },
    { code: '1301', name: 'انبار کالا', type: account_schema_1.AccountType.ASSET, level: 3, parentCode: '1300' },
    { code: '1400', name: 'مالیات و عوارض', type: account_schema_1.AccountType.ASSET, level: 2, parentCode: '1000' },
    { code: '1401', name: 'مالیات بر ارزش افزوده خرید (دریافتنی)', type: account_schema_1.AccountType.ASSET, level: 3, parentCode: '1400' },
    { code: '2000', name: 'بدهی‌ها', type: account_schema_1.AccountType.LIABILITY, level: 1 },
    { code: '2100', name: 'حساب‌های پرداختنی', type: account_schema_1.AccountType.LIABILITY, level: 2, parentCode: '2000' },
    { code: '2101', name: 'بستانکاران تجاری', type: account_schema_1.AccountType.LIABILITY, level: 3, parentCode: '2100' },
    { code: '2200', name: 'مالیات پرداختنی', type: account_schema_1.AccountType.LIABILITY, level: 2, parentCode: '2000' },
    { code: '2201', name: 'مالیات بر ارزش افزوده فروش (پرداختنی)', type: account_schema_1.AccountType.LIABILITY, level: 3, parentCode: '2200' },
    { code: '3000', name: 'حقوق صاحبان سهام', type: account_schema_1.AccountType.EQUITY, level: 1 },
    { code: '3100', name: 'سرمایه', type: account_schema_1.AccountType.EQUITY, level: 2, parentCode: '3000' },
    { code: '3200', name: 'سود انباشته', type: account_schema_1.AccountType.EQUITY, level: 2, parentCode: '3000' },
    { code: '4000', name: 'درآمدها', type: account_schema_1.AccountType.REVENUE, level: 1 },
    { code: '4100', name: 'فروش کالا', type: account_schema_1.AccountType.REVENUE, level: 2, parentCode: '4000' },
    { code: '4200', name: 'درآمد خدمات', type: account_schema_1.AccountType.REVENUE, level: 2, parentCode: '4000' },
    { code: '4300', name: 'سایر درآمدها', type: account_schema_1.AccountType.REVENUE, level: 2, parentCode: '4000' },
    { code: '5000', name: 'هزینه‌ها', type: account_schema_1.AccountType.EXPENSE, level: 1 },
    { code: '5100', name: 'هزینه‌های عملیاتی', type: account_schema_1.AccountType.EXPENSE, level: 2, parentCode: '5000' },
    { code: '5200', name: 'بهای تمام‌شده کالای فروش‌رفته', type: account_schema_1.AccountType.EXPENSE, level: 2, parentCode: '5000' },
];
//# sourceMappingURL=accounting.seed.js.map