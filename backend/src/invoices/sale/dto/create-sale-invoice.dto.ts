export class SaleItemDto {
  productId: string;
  quantity: number;
  /** ورودی به کیلو یا بسته — پیش‌فرض بسته */
  inputMode?: 'kilo' | 'package';
  quantityKg?: number;
  packageCount?: number;
}

export class InvoicePaymentsDto {
  cashAmount?: number;
  cardAmount?: number;
  checkAmount?: number;
  creditAmount?: number;
}

export class CreateSaleInvoiceDto {
  invoiceNumber: string;
  date?: Date;
  customer?: string;
  saleType: 'wholesale' | 'retail' | 'supermarket';
  items: SaleItemDto[];
  paymentMethod?: string;
  paymentStatus?: 'unpaid' | 'partial' | 'paid';
  paymentDueDate?: string;
  payments?: InvoicePaymentsDto;
  notes?: string;
  marketer?: string;
}

export class UpdateSaleInvoiceDto {
  paymentMethod?: string;
  paymentStatus?: 'unpaid' | 'partial' | 'paid';
  paymentDueDate?: string;
  payments?: InvoicePaymentsDto;
  notes?: string;
  paidAt?: string;
}
