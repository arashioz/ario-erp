import {
  IsArray,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { OfficialInvoiceStatus } from '../official-invoice.schema';

export class OfficialInvoiceItemDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  product?: string;

  @ApiProperty()
  @IsString()
  productName: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  quantity: number;

  @ApiPropertyOptional({ default: 'عدد' })
  @IsOptional()
  @IsString()
  unit?: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  unitPrice: number;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  discount?: number;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  taxPercent?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  vatPercent?: number;
}

export class CreateOfficialInvoiceDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  invoiceDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  customer?: string;

  @ApiProperty()
  @IsString()
  customerName: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  customerNationalId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  customerEconomicCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  customerPostalCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  customerAddress?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  customerPhone?: string;

  @ApiProperty({ type: [OfficialInvoiceItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OfficialInvoiceItemDto)
  items: OfficialInvoiceItemDto[];

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  shippingCost?: number;

  @ApiPropertyOptional({ default: 'IRR' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  attachments?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  proformaId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  saleInvoiceId?: string;
}

export class UpdateOfficialInvoiceDto extends PartialType(CreateOfficialInvoiceDto) {}

export class ChangeOfficialStatusDto {
  @ApiProperty({ enum: OfficialInvoiceStatus })
  @IsEnum(OfficialInvoiceStatus)
  status: OfficialInvoiceStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  reason?: string;
}
