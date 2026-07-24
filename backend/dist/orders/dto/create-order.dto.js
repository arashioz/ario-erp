"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrderDto = exports.CreateOrderDto = exports.OrderItemDto = void 0;
class OrderItemDto {
    productId;
    quantity;
}
exports.OrderItemDto = OrderItemDto;
class CreateOrderDto {
    customerPhone;
    customerName;
    type;
    items;
    address;
    city;
    notes;
    marketer;
    source;
    paymentDueDate;
    paymentMethod;
}
exports.CreateOrderDto = CreateOrderDto;
class UpdateOrderDto {
    status;
    city;
    address;
    notes;
    paymentStatus;
    paymentDueDate;
    paidAt;
    paymentMethod;
    paymentNotes;
}
exports.UpdateOrderDto = UpdateOrderDto;
//# sourceMappingURL=create-order.dto.js.map