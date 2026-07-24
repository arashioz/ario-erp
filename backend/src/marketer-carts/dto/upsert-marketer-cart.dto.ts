import { IsArray, IsEnum, IsNumber, IsOptional, IsString, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MarketerCartStatus } from '../marketer-cart.schema';

export class MarketerCartItemDto {
  @IsString()
  productId: string;

  @IsString()
  productName: string;

  @IsNumber()
  @Min(0.0001)
  @Type(() => Number)
  quantity: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  unitPrice?: number;

  @IsOptional()
  @IsString()
  image?: string;
}

export class UpsertMarketerCartDto {
  @IsString()
  marketerId: string;

  @IsOptional()
  @IsString()
  customerPhone?: string;

  @IsOptional()
  @IsString()
  customerName?: string;

  @IsOptional()
  @IsString()
  customerId?: string;

  @IsOptional()
  @IsString()
  saleType?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MarketerCartItemDto)
  items: MarketerCartItemDto[];

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  totalAmount?: number;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  coords?: { lat: number; lng: number };

  @IsOptional()
  @IsString()
  salesPlan?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  discountPercent?: number;

  @IsOptional()
  @IsEnum(MarketerCartStatus)
  status?: MarketerCartStatus;
}
