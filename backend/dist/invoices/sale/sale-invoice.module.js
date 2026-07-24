"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoicesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const sale_invoice_service_1 = require("./sale-invoice.service");
const sale_invoice_controller_1 = require("./sale-invoice.controller");
const sale_invoice_schema_1 = require("./sale-invoice.schema");
const products_module_1 = require("../../products/products.module");
const customers_module_1 = require("../../customers/customers.module");
const marketers_module_1 = require("../../marketers/marketers.module");
const festivals_module_1 = require("../../festivals/festivals.module");
const accounting_module_1 = require("../../accounting/accounting.module");
let SaleInvoicesModule = class SaleInvoicesModule {
};
exports.SaleInvoicesModule = SaleInvoicesModule;
exports.SaleInvoicesModule = SaleInvoicesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: sale_invoice_schema_1.SaleInvoice.name, schema: sale_invoice_schema_1.SaleInvoiceSchema }]),
            products_module_1.ProductsModule,
            customers_module_1.CustomersModule,
            marketers_module_1.MarketersModule,
            festivals_module_1.FestivalsModule,
            accounting_module_1.AccountingModule,
        ],
        controllers: [sale_invoice_controller_1.SaleInvoicesController],
        providers: [sale_invoice_service_1.SaleInvoicesService],
        exports: [sale_invoice_service_1.SaleInvoicesService],
    })
], SaleInvoicesModule);
//# sourceMappingURL=sale-invoice.module.js.map