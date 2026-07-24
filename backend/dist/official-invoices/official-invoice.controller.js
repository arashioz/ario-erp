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
exports.OfficialInvoicesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const official_invoice_service_1 = require("./official-invoice.service");
const official_invoice_dto_1 = require("./dto/official-invoice.dto");
let OfficialInvoicesController = class OfficialInvoicesController {
    service;
    constructor(service) {
        this.service = service;
    }
    meta(req) {
        return {
            ip: req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip,
            actorName: req.headers['x-actor-name'] || undefined,
            actorId: req.headers['x-actor-id'] || undefined,
        };
    }
    create(dto, req) {
        return this.service.create(dto, this.meta(req));
    }
    findAll(status, search, fiscalYear) {
        return this.service.findAll({ status, search, fiscalYear });
    }
    taxReport(from, to) {
        return this.service.taxReport(from ? new Date(from) : undefined, to ? new Date(to) : undefined);
    }
    async pdf(id, res) {
        const { buffer, filename } = await this.service.generatePdf(id);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.send(buffer);
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, dto, req) {
        return this.service.update(id, dto, this.meta(req));
    }
    changeStatus(id, dto, req) {
        return this.service.changeStatus(id, dto, this.meta(req));
    }
    remove(id, body, req) {
        return this.service.softDelete(id, body?.password, this.meta(req));
    }
};
exports.OfficialInvoicesController = OfficialInvoicesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create official invoice (draft)' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [official_invoice_dto_1.CreateOfficialInvoiceDto, Object]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List official invoices' }),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Query)('search')),
    __param(2, (0, common_1.Query)('fiscalYear')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('reports/tax'),
    (0, swagger_1.ApiOperation)({ summary: 'VAT/tax report from official invoices' }),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "taxReport", null);
__decorate([
    (0, common_1.Get)(':id/pdf'),
    (0, swagger_1.ApiOperation)({ summary: 'Download official invoice PDF' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OfficialInvoicesController.prototype, "pdf", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get official invoice' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update draft/pending official invoice' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, official_invoice_dto_1.UpdateOfficialInvoiceDto, Object]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, swagger_1.ApiOperation)({ summary: 'Change official invoice status' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, official_invoice_dto_1.ChangeOfficialStatusDto, Object]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "changeStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Soft-delete official invoice' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], OfficialInvoicesController.prototype, "remove", null);
exports.OfficialInvoicesController = OfficialInvoicesController = __decorate([
    (0, swagger_1.ApiTags)('Official Invoices'),
    (0, common_1.Controller)('official-invoices'),
    __metadata("design:paramtypes", [official_invoice_service_1.OfficialInvoicesService])
], OfficialInvoicesController);
//# sourceMappingURL=official-invoice.controller.js.map