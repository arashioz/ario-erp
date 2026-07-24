"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfficialInvoicesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const official_invoice_schema_1 = require("./official-invoice.schema");
const official_invoice_service_1 = require("./official-invoice.service");
const official_invoice_controller_1 = require("./official-invoice.controller");
const tax_module_1 = require("../tax/tax.module");
const company_module_1 = require("../company/company.module");
const accounting_module_1 = require("../accounting/accounting.module");
const audit_module_1 = require("../audit/audit.module");
let OfficialInvoicesModule = class OfficialInvoicesModule {
};
exports.OfficialInvoicesModule = OfficialInvoicesModule;
exports.OfficialInvoicesModule = OfficialInvoicesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: official_invoice_schema_1.OfficialInvoice.name, schema: official_invoice_schema_1.OfficialInvoiceSchema }]),
            tax_module_1.TaxModule,
            company_module_1.CompanyModule,
            accounting_module_1.AccountingModule,
            audit_module_1.AuditModule,
        ],
        controllers: [official_invoice_controller_1.OfficialInvoicesController],
        providers: [official_invoice_service_1.OfficialInvoicesService],
        exports: [official_invoice_service_1.OfficialInvoicesService],
    })
], OfficialInvoicesModule);
//# sourceMappingURL=official-invoice.module.js.map