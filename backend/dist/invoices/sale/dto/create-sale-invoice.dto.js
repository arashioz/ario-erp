"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSaleInvoiceDto = exports.CreateSaleInvoiceDto = exports.InvoicePaymentsDto = exports.SaleItemDto = void 0;
class SaleItemDto {
    productId;
    quantity;
    inputMode;
    quantityKg;
    packageCount;
}
exports.SaleItemDto = SaleItemDto;
class InvoicePaymentsDto {
    cashAmount;
    cardAmount;
    checkAmount;
    creditAmount;
}
exports.InvoicePaymentsDto = InvoicePaymentsDto;
class CreateSaleInvoiceDto {
    invoiceNumber;
    date;
    customer;
    saleType;
    items;
    paymentMethod;
    paymentStatus;
    paymentDueDate;
    payments;
    notes;
    marketer;
}
exports.CreateSaleInvoiceDto = CreateSaleInvoiceDto;
class UpdateSaleInvoiceDto {
    paymentMethod;
    paymentStatus;
    paymentDueDate;
    payments;
    notes;
    paidAt;
}
exports.UpdateSaleInvoiceDto = UpdateSaleInvoiceDto;
//# sourceMappingURL=create-sale-invoice.dto.js.map