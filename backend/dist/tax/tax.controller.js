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
exports.TaxController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const tax_service_1 = require("./tax.service");
const tax_dto_1 = require("./dto/tax.dto");
let TaxController = class TaxController {
    taxService;
    constructor(taxService) {
        this.taxService = taxService;
    }
    getSettings() {
        return this.taxService.getSettings();
    }
    updateSettings(dto) {
        return this.taxService.updateSettings(dto);
    }
    calculate(dto) {
        return this.taxService.calculateWithSettings(dto);
    }
    listFiscalYears() {
        return this.taxService.listFiscalYears();
    }
    currentFiscalYear() {
        return this.taxService.getCurrentFiscalYear();
    }
    createFiscalYear(dto) {
        return this.taxService.createFiscalYear(dto);
    }
    setCurrent(id) {
        return this.taxService.setCurrentFiscalYear(id);
    }
    close(id) {
        return this.taxService.closeFiscalYear(id);
    }
    history(limit) {
        return this.taxService.history(limit ? Number(limit) : 50);
    }
    report(from, to) {
        return this.taxService.taxReportSummary(from ? new Date(from) : undefined, to ? new Date(to) : undefined);
    }
};
exports.TaxController = TaxController;
__decorate([
    (0, common_1.Get)('settings'),
    (0, swagger_1.ApiOperation)({ summary: 'Get tax settings' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "getSettings", null);
__decorate([
    (0, common_1.Put)('settings'),
    (0, swagger_1.ApiOperation)({ summary: 'Update tax settings' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tax_dto_1.UpdateTaxSettingsDto]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "updateSettings", null);
__decorate([
    (0, common_1.Post)('calculate'),
    (0, swagger_1.ApiOperation)({ summary: 'Calculate VAT/tax breakdown' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tax_dto_1.CalculateTaxDto]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "calculate", null);
__decorate([
    (0, common_1.Get)('fiscal-years'),
    (0, swagger_1.ApiOperation)({ summary: 'List fiscal years' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "listFiscalYears", null);
__decorate([
    (0, common_1.Get)('fiscal-years/current'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current fiscal year' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "currentFiscalYear", null);
__decorate([
    (0, common_1.Post)('fiscal-years'),
    (0, swagger_1.ApiOperation)({ summary: 'Create fiscal year' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tax_dto_1.CreateFiscalYearDto]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "createFiscalYear", null);
__decorate([
    (0, common_1.Patch)('fiscal-years/:id/current'),
    (0, swagger_1.ApiOperation)({ summary: 'Set fiscal year as current' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "setCurrent", null);
__decorate([
    (0, common_1.Patch)('fiscal-years/:id/close'),
    (0, swagger_1.ApiOperation)({ summary: 'Close fiscal year' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "close", null);
__decorate([
    (0, common_1.Get)('history'),
    (0, swagger_1.ApiOperation)({ summary: 'Tax history log' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "history", null);
__decorate([
    (0, common_1.Get)('reports/summary'),
    (0, swagger_1.ApiOperation)({ summary: 'Tax report summary placeholder (wired to invoices)' }),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TaxController.prototype, "report", null);
exports.TaxController = TaxController = __decorate([
    (0, swagger_1.ApiTags)('Tax'),
    (0, common_1.Controller)('tax'),
    __metadata("design:paramtypes", [tax_service_1.TaxService])
], TaxController);
//# sourceMappingURL=tax.controller.js.map