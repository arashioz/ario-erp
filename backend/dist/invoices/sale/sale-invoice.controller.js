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
exports.SaleInvoicesController = void 0;
const common_1 = require("@nestjs/common");
const sale_invoice_service_1 = require("./sale-invoice.service");
const create_sale_invoice_dto_1 = require("./dto/create-sale-invoice.dto");
let SaleInvoicesController = class SaleInvoicesController {
    saleInvoicesService;
    constructor(saleInvoicesService) {
        this.saleInvoicesService = saleInvoicesService;
    }
    create(createSaleInvoiceDto) {
        return this.saleInvoicesService.create(createSaleInvoiceDto);
    }
    findAll(search, saleType, marketer) {
        return this.saleInvoicesService.findAll(search, saleType, marketer);
    }
    paymentReminders(days) {
        return this.saleInvoicesService.paymentReminders(days ? Number(days) : 7);
    }
    async pdf(id, res) {
        const { buffer, filename } = await this.saleInvoicesService.generatePdf(id);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.send(buffer);
    }
    findOne(id) {
        return this.saleInvoicesService.findOne(id);
    }
    markPaid(id) {
        return this.saleInvoicesService.markPaid(id);
    }
    update(id, dto) {
        return this.saleInvoicesService.update(id, dto);
    }
    remove(id, body) {
        return this.saleInvoicesService.remove(id, body?.password);
    }
};
exports.SaleInvoicesController = SaleInvoicesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_sale_invoice_dto_1.CreateSaleInvoiceDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('saleType')),
    __param(2, (0, common_1.Query)('marketer')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('payment-reminders'),
    __param(0, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "paymentReminders", null);
__decorate([
    (0, common_1.Get)(':id/pdf'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SaleInvoicesController.prototype, "pdf", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/mark-paid'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "markPaid", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_sale_invoice_dto_1.UpdateSaleInvoiceDto]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SaleInvoicesController.prototype, "remove", null);
exports.SaleInvoicesController = SaleInvoicesController = __decorate([
    (0, common_1.Controller)('sale-invoices'),
    __metadata("design:paramtypes", [sale_invoice_service_1.SaleInvoicesService])
], SaleInvoicesController);
//# sourceMappingURL=sale-invoice.controller.js.map