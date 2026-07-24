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
exports.FestivalsController = void 0;
const common_1 = require("@nestjs/common");
const festivals_service_1 = require("./festivals.service");
const festival_dto_1 = require("./dto/festival.dto");
let FestivalsController = class FestivalsController {
    festivalsService;
    constructor(festivalsService) {
        this.festivalsService = festivalsService;
    }
    create(dto) {
        return this.festivalsService.create(dto);
    }
    findAll(active, current) {
        return this.festivalsService.findAll({
            activeOnly: active === 'true',
            currentOnly: current === 'true',
        });
    }
    active(customerType) {
        return this.festivalsService.getActiveAt(new Date(), customerType);
    }
    findOne(id) {
        return this.festivalsService.findOne(id);
    }
    update(id, dto) {
        return this.festivalsService.update(id, dto);
    }
    remove(id) {
        return this.festivalsService.remove(id);
    }
};
exports.FestivalsController = FestivalsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [festival_dto_1.CreateFestivalDto]),
    __metadata("design:returntype", void 0)
], FestivalsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('active')),
    __param(1, (0, common_1.Query)('current')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], FestivalsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('active'),
    __param(0, (0, common_1.Query)('customerType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FestivalsController.prototype, "active", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FestivalsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, festival_dto_1.UpdateFestivalDto]),
    __metadata("design:returntype", void 0)
], FestivalsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FestivalsController.prototype, "remove", null);
exports.FestivalsController = FestivalsController = __decorate([
    (0, common_1.Controller)('festivals'),
    __metadata("design:paramtypes", [festivals_service_1.FestivalsService])
], FestivalsController);
//# sourceMappingURL=festivals.controller.js.map