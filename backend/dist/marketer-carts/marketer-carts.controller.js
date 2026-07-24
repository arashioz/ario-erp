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
exports.MarketerCartsController = void 0;
const common_1 = require("@nestjs/common");
const marketer_carts_service_1 = require("./marketer-carts.service");
const upsert_marketer_cart_dto_1 = require("./dto/upsert-marketer-cart.dto");
const marketer_cart_schema_1 = require("./marketer-cart.schema");
let MarketerCartsController = class MarketerCartsController {
    marketerCartsService;
    constructor(marketerCartsService) {
        this.marketerCartsService = marketerCartsService;
    }
    upsert(dto) {
        return this.marketerCartsService.upsert(dto);
    }
    findAll(marketerId, customerPhone, status) {
        return this.marketerCartsService.findAll({ marketerId, customerPhone, status });
    }
    findOne(id) {
        return this.marketerCartsService.findOne(id);
    }
    async convert(id) {
        const cart = await this.marketerCartsService.findOne(id);
        cart.status = marketer_cart_schema_1.MarketerCartStatus.CONVERTED;
        cart.lastActivityAt = new Date();
        return cart.save();
    }
};
exports.MarketerCartsController = MarketerCartsController;
__decorate([
    (0, common_1.Post)('upsert'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [upsert_marketer_cart_dto_1.UpsertMarketerCartDto]),
    __metadata("design:returntype", void 0)
], MarketerCartsController.prototype, "upsert", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('marketerId')),
    __param(1, (0, common_1.Query)('customerPhone')),
    __param(2, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], MarketerCartsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketerCartsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(':id/convert'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MarketerCartsController.prototype, "convert", null);
exports.MarketerCartsController = MarketerCartsController = __decorate([
    (0, common_1.Controller)('marketer-carts'),
    __metadata("design:paramtypes", [marketer_carts_service_1.MarketerCartsService])
], MarketerCartsController);
//# sourceMappingURL=marketer-carts.controller.js.map