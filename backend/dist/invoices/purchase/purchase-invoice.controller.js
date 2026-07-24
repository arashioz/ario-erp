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
exports.PurchaseInvoicesController = void 0;
const common_1 = require("@nestjs/common");
const purchase_invoice_service_1 = require("./purchase-invoice.service");
const create_purchase_invoice_dto_1 = require("./dto/create-purchase-invoice.dto");
const update_purchase_invoice_dto_1 = require("./dto/update-purchase-invoice.dto");
let PurchaseInvoicesController = class PurchaseInvoicesController {
    purchaseInvoicesService;
    constructor(purchaseInvoicesService) {
        this.purchaseInvoicesService = purchaseInvoicesService;
    }
    create(createPurchaseInvoiceDto) {
        return this.purchaseInvoicesService.create(createPurchaseInvoiceDto);
    }
    findAll(search) {
        return this.purchaseInvoicesService.findAll(search);
    }
    findOne(id) {
        return this.purchaseInvoicesService.findOne(id);
    }
    update(id, dto) {
        return this.purchaseInvoicesService.update(id, dto);
    }
    remove(id, body) {
        return this.purchaseInvoicesService.remove(id, body?.password);
    }
};
exports.PurchaseInvoicesController = PurchaseInvoicesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_purchase_invoice_dto_1.CreatePurchaseInvoiceDto]),
    __metadata("design:returntype", void 0)
], PurchaseInvoicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PurchaseInvoicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PurchaseInvoicesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_purchase_invoice_dto_1.UpdatePurchaseInvoiceDto]),
    __metadata("design:returntype", void 0)
], PurchaseInvoicesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PurchaseInvoicesController.prototype, "remove", null);
exports.PurchaseInvoicesController = PurchaseInvoicesController = __decorate([
    (0, common_1.Controller)('purchase-invoices'),
    __metadata("design:paramtypes", [purchase_invoice_service_1.PurchaseInvoicesService])
], PurchaseInvoicesController);
//# sourceMappingURL=purchase-invoice.controller.js.map