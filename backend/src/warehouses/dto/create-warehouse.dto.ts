import { IsString, IsOptional } from 'class-validator';

export class CreateWarehouseDto {
  name: string;
  address?: string;
  manager?: string;
  phone?: string;
}

export class UpdateWarehouseDto {
  name?: string;
  address?: string;
  manager?: string;
  phone?: string;
  isActive?: boolean;
}
