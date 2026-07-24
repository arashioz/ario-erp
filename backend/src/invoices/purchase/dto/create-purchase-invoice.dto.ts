import {
  IsArray,
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PurchaseItemDto {
  @IsString()
  productId: string;

  @IsNumber()
  @Min(0.0001)
  @Type(() => Number)
  quantity: number;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  unitPrice: number;

  /** override برای این ردیف — در غیر این صورت از costMode فاکتور */
  @IsOptional()
  @IsIn(['weighted', 'last'])
  costMode?: 'weighted' | 'last';
}

export class CreatePurchaseInvoiceDto {
  @IsString()
  invoiceNumber: string;

  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsString()
  supplier?: string;

  @IsOptional()
  @IsString()
  supplierId?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PurchaseItemDto)
  items: PurchaseItemDto[];

  /** پیش‌فرض: میانگین موزون */
  @IsOptional()
  @IsIn(['weighted', 'last'])
  costMode?: 'weighted' | 'last';
}
