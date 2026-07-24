"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountingModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const accounting_service_1 = require("./accounting.service");
const accounting_controller_1 = require("./accounting.controller");
const account_schema_1 = require("./schemas/account.schema");
const cashbox_schema_1 = require("./schemas/cashbox.schema");
const bank_account_schema_1 = require("./schemas/bank-account.schema");
const ledger_entry_schema_1 = require("./schemas/ledger-entry.schema");
const expense_schema_1 = require("./schemas/expense.schema");
const income_schema_1 = require("./schemas/income.schema");
const journal_entry_schema_1 = require("./schemas/journal-entry.schema");
const payment_schema_1 = require("./schemas/payment.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const purchase_invoice_schema_1 = require("../invoices/purchase/purchase-invoice.schema");
const customer_schema_1 = require("../customers/customer.schema");
const product_schema_1 = require("../products/product.schema");
const supplier_schema_1 = require("../suppliers/supplier.schema");
let AccountingModule = class AccountingModule {
};
exports.AccountingModule = AccountingModule;
exports.AccountingModule = AccountingModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: account_schema_1.Account.name, schema: account_schema_1.AccountSchema },
                { name: cashbox_schema_1.Cashbox.name, schema: cashbox_schema_1.CashboxSchema },
                { name: bank_account_schema_1.BankAccount.name, schema: bank_account_schema_1.BankAccountSchema },
                { name: ledger_entry_schema_1.LedgerEntry.name, schema: ledger_entry_schema_1.LedgerEntrySchema },
                { name: expense_schema_1.Expense.name, schema: expense_schema_1.ExpenseSchema },
                { name: income_schema_1.Income.name, schema: income_schema_1.IncomeSchema },
                { name: journal_entry_schema_1.JournalEntry.name, schema: journal_entry_schema_1.JournalEntrySchema },
                { name: payment_schema_1.AccPayment.name, schema: payment_schema_1.AccPaymentSchema },
                { name: sale_invoice_schema_1.SaleInvoice.name, schema: sale_invoice_schema_1.SaleInvoiceSchema },
                { name: purchase_invoice_schema_1.PurchaseInvoice.name, schema: purchase_invoice_schema_1.PurchaseInvoiceSchema },
                { name: customer_schema_1.Customer.name, schema: customer_schema_1.CustomerSchema },
                { name: product_schema_1.Product.name, schema: product_schema_1.ProductSchema },
                { name: supplier_schema_1.Supplier.name, schema: supplier_schema_1.SupplierSchema },
            ]),
        ],
        controllers: [accounting_controller_1.AccountingController],
        providers: [accounting_service_1.AccountingService],
        exports: [accounting_service_1.AccountingService],
    })
], AccountingModule);
//# sourceMappingURL=accounting.module.js.map