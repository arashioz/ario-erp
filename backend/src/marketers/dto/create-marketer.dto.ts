import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateMarketerDto {
  @IsString()
  name: string;

  @IsString()
  phone: string;

  @IsString()
  @MinLength(4)
  password: string;

  @IsOptional()
  @IsNumber()
  monthlyRevenueTarget?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class LoginMarketerDto {
  @IsString()
  phone: string;

  @IsString()
  password: string;
}
