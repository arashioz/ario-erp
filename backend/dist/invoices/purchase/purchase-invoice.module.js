"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PurchaseInvoicesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const purchase_invoice_service_1 = require("./purchase-invoice.service");
const purchase_invoice_controller_1 = require("./purchase-invoice.controller");
const purchase_invoice_schema_1 = require("./purchase-invoice.schema");
const products_module_1 = require("../../products/products.module");
const accounting_module_1 = require("../../accounting/accounting.module");
const suppliers_module_1 = require("../../suppliers/suppliers.module");
let PurchaseInvoicesModule = class PurchaseInvoicesModule {
};
exports.PurchaseInvoicesModule = PurchaseInvoicesModule;
exports.PurchaseInvoicesModule = PurchaseInvoicesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: purchase_invoice_schema_1.PurchaseInvoice.name, schema: purchase_invoice_schema_1.PurchaseInvoiceSchema }]),
            products_module_1.ProductsModule,
            accounting_module_1.AccountingModule,
            suppliers_module_1.SuppliersModule,
        ],
        controllers: [purchase_invoice_controller_1.PurchaseInvoicesController],
        providers: [purchase_invoice_service_1.PurchaseInvoicesService],
        exports: [purchase_invoice_service_1.PurchaseInvoicesService],
    })
], PurchaseInvoicesModule);
//# sourceMappingURL=purchase-invoice.module.js.map