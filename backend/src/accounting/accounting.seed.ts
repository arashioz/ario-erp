import { AccountType } from './schemas/account.schema';

export const DEFAULT_CHART: Array<{
  code: string;
  name: string;
  type: AccountType;
  level: number;
  parentCode?: string;
  description?: string;
}> = [
  { code: '1000', name: 'دارایی‌ها', type: AccountType.ASSET, level: 1, description: 'گروه دارایی' },
  { code: '1100', name: 'موجودی نقد و بانک', type: AccountType.ASSET, level: 2, parentCode: '1000' },
  { code: '1101', name: 'صندوق', type: AccountType.ASSET, level: 3, parentCode: '1100' },
  { code: '1102', name: 'بانک', type: AccountType.ASSET, level: 3, parentCode: '1100' },
  { code: '1200', name: 'حساب‌های دریافتنی', type: AccountType.ASSET, level: 2, parentCode: '1000' },
  { code: '1201', name: 'بدهکاران تجاری', type: AccountType.ASSET, level: 3, parentCode: '1200' },
  { code: '1300', name: 'موجودی کالا', type: AccountType.ASSET, level: 2, parentCode: '1000' },
  { code: '1301', name: 'انبار کالا', type: AccountType.ASSET, level: 3, parentCode: '1300' },
  { code: '1400', name: 'مالیات و عوارض', type: AccountType.ASSET, level: 2, parentCode: '1000' },
  { code: '1401', name: 'مالیات بر ارزش افزوده خرید (دریافتنی)', type: AccountType.ASSET, level: 3, parentCode: '1400' },

  { code: '2000', name: 'بدهی‌ها', type: AccountType.LIABILITY, level: 1 },
  { code: '2100', name: 'حساب‌های پرداختنی', type: AccountType.LIABILITY, level: 2, parentCode: '2000' },
  { code: '2101', name: 'بستانکاران تجاری', type: AccountType.LIABILITY, level: 3, parentCode: '2100' },
  { code: '2200', name: 'مالیات پرداختنی', type: AccountType.LIABILITY, level: 2, parentCode: '2000' },
  { code: '2201', name: 'مالیات بر ارزش افزوده فروش (پرداختنی)', type: AccountType.LIABILITY, level: 3, parentCode: '2200' },

  { code: '3000', name: 'حقوق صاحبان سهام', type: AccountType.EQUITY, level: 1 },
  { code: '3100', name: 'سرمایه', type: AccountType.EQUITY, level: 2, parentCode: '3000' },
  { code: '3200', name: 'سود انباشته', type: AccountType.EQUITY, level: 2, parentCode: '3000' },

  { code: '4000', name: 'درآمدها', type: AccountType.REVENUE, level: 1 },
  { code: '4100', name: 'فروش کالا', type: AccountType.REVENUE, level: 2, parentCode: '4000' },
  { code: '4200', name: 'درآمد خدمات', type: AccountType.REVENUE, level: 2, parentCode: '4000' },
  { code: '4300', name: 'سایر درآمدها', type: AccountType.REVENUE, level: 2, parentCode: '4000' },

  { code: '5000', name: 'هزینه‌ها', type: AccountType.EXPENSE, level: 1 },
  { code: '5100', name: 'هزینه‌های عملیاتی', type: AccountType.EXPENSE, level: 2, parentCode: '5000' },
  { code: '5200', name: 'بهای تمام‌شده کالای فروش‌رفته', type: AccountType.EXPENSE, level: 2, parentCode: '5000' },
];
