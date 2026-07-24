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
exports.SalesPlansController = void 0;
const common_1 = require("@nestjs/common");
const sales_plans_service_1 = require("./sales-plans.service");
const sales_plan_dto_1 = require("./dto/sales-plan.dto");
let SalesPlansController = class SalesPlansController {
    salesPlansService;
    constructor(salesPlansService) {
        this.salesPlansService = salesPlansService;
    }
    create(dto) {
        return this.salesPlansService.create(dto);
    }
    findAll(active) {
        return this.salesPlansService.findAll(active === 'true');
    }
    suggestions(customerId) {
        return this.salesPlansService.suggestPlans(customerId);
    }
    acceptSuggestion(dto) {
        return this.salesPlansService.acceptSuggestion(dto);
    }
    findOne(id) {
        return this.salesPlansService.findOne(id);
    }
    update(id, dto) {
        return this.salesPlansService.update(id, dto);
    }
    remove(id) {
        return this.salesPlansService.remove(id);
    }
};
exports.SalesPlansController = SalesPlansController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sales_plan_dto_1.CreateSalesPlanDto]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('active')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('suggestions'),
    __param(0, (0, common_1.Query)('customerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "suggestions", null);
__decorate([
    (0, common_1.Post)('suggestions/accept'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sales_plan_dto_1.CreateSalesPlanDto]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "acceptSuggestion", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, sales_plan_dto_1.UpdateSalesPlanDto]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalesPlansController.prototype, "remove", null);
exports.SalesPlansController = SalesPlansController = __decorate([
    (0, common_1.Controller)('sales-plans'),
    __metadata("design:paramtypes", [sales_plans_service_1.SalesPlansService])
], SalesPlansController);
//# sourceMappingURL=sales-plans.controller.js.map