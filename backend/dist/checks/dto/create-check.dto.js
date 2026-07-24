"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCheckDto = exports.CreateCheckDto = void 0;
class CreateCheckDto {
    checkNumber;
    amount;
    dueDate;
    customer;
    customerName;
    customerPhone;
    bankName;
    saleInvoice;
    notes;
}
exports.CreateCheckDto = CreateCheckDto;
class UpdateCheckDto {
    checkNumber;
    amount;
    dueDate;
    customer;
    customerName;
    customerPhone;
    bankName;
    status;
    saleInvoice;
    notes;
    paidAt;
}
exports.UpdateCheckDto = UpdateCheckDto;
//# sourceMappingURL=create-check.dto.js.map