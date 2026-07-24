export declare class OrderItemDto {
    productId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    customerPhone: string;
    customerName?: string;
    type: 'wholesale' | 'retail';
    items: OrderItemDto[];
    address?: string;
    city?: string;
    notes?: string;
    marketer?: string;
    source?: 'admin' | 'storefront';
    paymentDueDate?: string;
    paymentMethod?: string;
}
export declare class UpdateOrderDto {
    status?: 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled';
    city?: string;
    address?: string;
    notes?: string;
    paymentStatus?: 'unpaid' | 'partial' | 'paid';
    paymentDueDate?: string;
    paidAt?: string;
    paymentMethod?: string;
    paymentNotes?: string;
}
