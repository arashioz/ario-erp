import { MarketerCartStatus } from '../marketer-cart.schema';
export declare class MarketerCartItemDto {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice?: number;
    image?: string;
}
export declare class UpsertMarketerCartDto {
    marketerId: string;
    customerPhone?: string;
    customerName?: string;
    customerId?: string;
    saleType?: string;
    items: MarketerCartItemDto[];
    totalAmount?: number;
    notes?: string;
    address?: string;
    coords?: {
        lat: number;
        lng: number;
    };
    salesPlan?: string;
    discountPercent?: number;
    status?: MarketerCartStatus;
}
