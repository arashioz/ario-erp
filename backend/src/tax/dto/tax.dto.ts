import {
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdateTaxSettingsDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  vatPercent?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  otherTaxPercent?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  vatEnabled?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  pricesIncludeVat?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  vatPayableAccountCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  vatReceivableAccountCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  taxOfficeCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  taxFileNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}

export class CreateFiscalYearDto {
  @ApiProperty()
  @IsString()
  code: string;

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsDateString()
  startDate: string;

  @ApiProperty()
  @IsDateString()
  endDate: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;
}

export class CalculateTaxDto {
  @ApiProperty({ description: 'Line amount before discount (or net of discount)' })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  amount: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  discount?: number;

  @ApiPropertyOptional({ description: 'Override VAT %; defaults to settings' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  vatPercent?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  pricesIncludeVat?: boolean;
}
