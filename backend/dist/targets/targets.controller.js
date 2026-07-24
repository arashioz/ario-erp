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
exports.TargetsController = void 0;
const common_1 = require("@nestjs/common");
const targets_service_1 = require("./targets.service");
const upsert_target_dto_1 = require("./dto/upsert-target.dto");
let TargetsController = class TargetsController {
    targetsService;
    constructor(targetsService) {
        this.targetsService = targetsService;
    }
    upsert(dto) {
        return this.targetsService.upsert(dto);
    }
    findAll(year) {
        return this.targetsService.findAll(year ? Number(year) : undefined);
    }
    progress(year, month) {
        return this.targetsService.getProgress(year ? Number(year) : undefined, month ? Number(month) : undefined);
    }
    remove(id) {
        return this.targetsService.remove(id);
    }
};
exports.TargetsController = TargetsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [upsert_target_dto_1.UpsertTargetDto]),
    __metadata("design:returntype", void 0)
], TargetsController.prototype, "upsert", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TargetsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('progress'),
    __param(0, (0, common_1.Query)('year')),
    __param(1, (0, common_1.Query)('month')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TargetsController.prototype, "progress", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TargetsController.prototype, "remove", null);
exports.TargetsController = TargetsController = __decorate([
    (0, common_1.Controller)('targets'),
    __metadata("design:paramtypes", [targets_service_1.TargetsService])
], TargetsController);
//# sourceMappingURL=targets.controller.js.map