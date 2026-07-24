export declare class CreateStockMovementDto {
    product: string;
    type: 'purchase' | 'sale' | 'transfer' | 'adjustment' | 'return';
    quantity: number;
    warehouse?: string;
    referenceId?: string;
    note?: string;
}
