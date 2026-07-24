"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCustomerDto = exports.CreateCustomerDto = void 0;
class CreateCustomerDto {
    name;
    phone;
    address;
    customerType;
    discountPercent;
    planWholesalePercentage;
    planRetailPercentage;
    salesPlan;
    notes;
}
exports.CreateCustomerDto = CreateCustomerDto;
class UpdateCustomerDto {
    name;
    phone;
    address;
    customerType;
    discountPercent;
    planWholesalePercentage;
    planRetailPercentage;
    salesPlan;
    notes;
    isActive;
    grade;
    gradeMode;
}
exports.UpdateCustomerDto = UpdateCustomerDto;
//# sourceMappingURL=create-customer.dto.js.map