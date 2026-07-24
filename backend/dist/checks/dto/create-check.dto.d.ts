export declare class CreateCheckDto {
    checkNumber: string;
    amount: number;
    dueDate: string;
    customer?: string;
    customerName?: string;
    customerPhone?: string;
    bankName?: string;
    saleInvoice?: string;
    notes?: string;
}
export declare class UpdateCheckDto {
    checkNumber?: string;
    amount?: number;
    dueDate?: string;
    customer?: string;
    customerName?: string;
    customerPhone?: string;
    bankName?: string;
    status?: 'pending' | 'paid' | 'bounced' | 'cancelled';
    saleInvoice?: string;
    notes?: string;
    paidAt?: string;
}
