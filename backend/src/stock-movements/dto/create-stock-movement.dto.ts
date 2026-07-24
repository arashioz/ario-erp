import { IsString, IsOptional, IsNumber, IsEnum, Min } from 'class-validator';

export class CreateStockMovementDto {
  product: string;
  type: 'purchase' | 'sale' | 'transfer' | 'adjustment' | 'return';
  quantity: number;
  warehouse?: string;
  referenceId?: string;
  note?: string;
}
