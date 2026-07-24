import { IsBoolean, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class UpdateAppSettingsDto {
  @IsOptional()
  @IsString()
  @MinLength(4)
  deletePassword?: string;

  @IsOptional()
  @IsString()
  @MinLength(4)
  editPurchasePassword?: string;

  @IsOptional()
  @IsBoolean()
  autoGradeEnabled?: boolean;

  @IsOptional()
  @IsNumber()
  @Min(0)
  goldenMinInvoiceCount?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  goldenMinTotalAmount?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  goldenMinPaidInvoices?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  defaultWholesalePercentage?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  defaultRetailPercentage?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  defaultSupermarketPercentage?: number;

  /** برای تغییر رمز باید رمز فعلی حذف تأیید شود */
  @IsOptional()
  @IsString()
  currentDeletePassword?: string;
}
