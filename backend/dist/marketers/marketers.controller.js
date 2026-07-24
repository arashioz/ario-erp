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
exports.MarketersController = void 0;
const common_1 = require("@nestjs/common");
const marketers_service_1 = require("./marketers.service");
const create_marketer_dto_1 = require("./dto/create-marketer.dto");
let MarketersController = class MarketersController {
    marketersService;
    constructor(marketersService) {
        this.marketersService = marketersService;
    }
    create(createMarketerDto) {
        return this.marketersService.create(createMarketerDto);
    }
    login(loginMarketerDto) {
        return this.marketersService.login(loginMarketerDto);
    }
    findAll() {
        return this.marketersService.findAll();
    }
    findByPhone(phone) {
        return this.marketersService.findByPhone(phone);
    }
    findOne(id) {
        return this.marketersService.findOne(id);
    }
    update(id, updateDto) {
        return this.marketersService.update(id, updateDto);
    }
    remove(id) {
        return this.marketersService.remove(id);
    }
};
exports.MarketersController = MarketersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_marketer_dto_1.CreateMarketerDto]),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_marketer_dto_1.LoginMarketerDto]),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "login", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('phone/:phone'),
    __param(0, (0, common_1.Param)('phone')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "findByPhone", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketersController.prototype, "remove", null);
exports.MarketersController = MarketersController = __decorate([
    (0, common_1.Controller)('marketers'),
    __metadata("design:paramtypes", [marketers_service_1.MarketersService])
], MarketersController);
//# sourceMappingURL=marketers.controller.js.map