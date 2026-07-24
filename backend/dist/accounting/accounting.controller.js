"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountingController = void 0;
const common_1 = require("@nestjs/common");
const accounting_service_1 = require("./accounting.service");
let AccountingController = class AccountingController {
    accounting;
    constructor(accounting) {
        this.accounting = accounting;
    }
    seed() {
        return this.accounting.ensureChartOfAccounts();
    }
    dashboard() {
        return this.accounting.dashboard();
    }
    reports(from, to) {
        return this.accounting.reports(from, to);
    }
    accounts(type) {
        return this.accounting.listAccounts(type);
    }
    createAccount(body) {
        return this.accounting.createAccount(body);
    }
    updateAccount(id, body) {
        return this.accounting.updateAccount(id, body);
    }
    ledger(accountId, cashboxId, bankAccountId, customerId, from, to) {
        return this.accounting.listLedger({
            accountId,
            cashboxId,
            bankAccountId,
            customerId,
            from,
            to,
        });
    }
    cashboxes() {
        return this.accounting.listCashboxes();
    }
    createCashbox(body) {
        return this.accounting.createCashbox(body);
    }
    updateCashbox(id, body) {
        return this.accounting.updateCashbox(id, body);
    }
    closeCashbox(id) {
        return this.accounting.closeCashbox(id);
    }
    banks() {
        return this.accounting.listBanks();
    }
    createBank(body) {
        return this.accounting.createBank(body);
    }
    updateBank(id, body) {
        return this.accounting.updateBank(id, body);
    }
    expenses() {
        return this.accounting.listExpenses();
    }
    createExpense(body) {
        return this.accounting.createExpense(body);
    }
    income() {
        return this.accounting.listIncomes();
    }
    createIncome(body) {
        return this.accounting.createIncome(body);
    }
    payments(kind) {
        return this.accounting.listPayments(kind);
    }
    createPayment(body) {
        return this.accounting.createPayment(body);
    }
    journals() {
        return this.accounting.listJournals();
    }
    createJournal(body) {
        return this.accounting.createJournal(body);
    }
    postJournal(id) {
        return this.accounting.postJournal(id);
    }
    customerFinancial(id) {
        return this.accounting.customerFinancial(id);
    }
};
exports.AccountingController = AccountingController;
__decorate([
    (0, common_1.Post)('seed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "seed", null);
__decorate([
    (0, common_1.Get)('dashboard'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "dashboard", null);
__decorate([
    (0, common_1.Get)('reports'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "reports", null);
__decorate([
    (0, common_1.Get)('accounts'),
    __param(0, (0, common_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "accounts", null);
__decorate([
    (0, common_1.Post)('accounts'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createAccount", null);
__decorate([
    (0, common_1.Patch)('accounts/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "updateAccount", null);
__decorate([
    (0, common_1.Get)('ledger'),
    __param(0, (0, common_1.Query)('accountId')),
    __param(1, (0, common_1.Query)('cashboxId')),
    __param(2, (0, common_1.Query)('bankAccountId')),
    __param(3, (0, common_1.Query)('customerId')),
    __param(4, (0, common_1.Query)('from')),
    __param(5, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "ledger", null);
__decorate([
    (0, common_1.Get)('cashboxes'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "cashboxes", null);
__decorate([
    (0, common_1.Post)('cashboxes'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createCashbox", null);
__decorate([
    (0, common_1.Patch)('cashboxes/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "updateCashbox", null);
__decorate([
    (0, common_1.Post)('cashboxes/:id/close'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "closeCashbox", null);
__decorate([
    (0, common_1.Get)('banks'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "banks", null);
__decorate([
    (0, common_1.Post)('banks'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createBank", null);
__decorate([
    (0, common_1.Patch)('banks/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "updateBank", null);
__decorate([
    (0, common_1.Get)('expenses'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "expenses", null);
__decorate([
    (0, common_1.Post)('expenses'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createExpense", null);
__decorate([
    (0, common_1.Get)('income'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "income", null);
__decorate([
    (0, common_1.Post)('income'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createIncome", null);
__decorate([
    (0, common_1.Get)('payments'),
    __param(0, (0, common_1.Query)('kind')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "payments", null);
__decorate([
    (0, common_1.Post)('payments'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createPayment", null);
__decorate([
    (0, common_1.Get)('journals'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "journals", null);
__decorate([
    (0, common_1.Post)('journals'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "createJournal", null);
__decorate([
    (0, common_1.Post)('journals/:id/post'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "postJournal", null);
__decorate([
    (0, common_1.Get)('customers/:id/financial'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AccountingController.prototype, "customerFinancial", null);
exports.AccountingController = AccountingController = __decorate([
    (0, common_1.Controller)('accounting'),
    __metadata("design:paramtypes", [accounting_service_1.AccountingService])
], AccountingController);
//# sourceMappingURL=accounting.controller.js.map