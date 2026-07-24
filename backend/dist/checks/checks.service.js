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
exports.ChecksService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const check_schema_1 = require("./check.schema");
let ChecksService = class ChecksService {
    checkModel;
    constructor(checkModel) {
        this.checkModel = checkModel;
    }
    async create(dto) {
        const check = new this.checkModel({
            ...dto,
            dueDate: new Date(dto.dueDate),
            status: check_schema_1.CheckStatus.PENDING,
        });
        return check.save();
    }
    async findAll(status) {
        const query = {};
        if (status)
            query.status = status;
        return this.checkModel
            .find(query)
            .populate('customer', 'name phone')
            .sort({ dueDate: 1 })
            .exec();
    }
    async getReminders(days = 7) {
        const now = new Date();
        const until = new Date();
        until.setDate(until.getDate() + days);
        const upcoming = await this.checkModel
            .find({
            status: check_schema_1.CheckStatus.PENDING,
            dueDate: { $gte: now, $lte: until },
        })
            .populate('customer', 'name phone')
            .sort({ dueDate: 1 })
            .exec();
        const overdue = await this.checkModel
            .find({
            status: check_schema_1.CheckStatus.PENDING,
            dueDate: { $lt: now },
        })
            .populate('customer', 'name phone')
            .sort({ dueDate: 1 })
            .exec();
        return { upcoming, overdue, days };
    }
    async findOne(id) {
        const check = await this.checkModel.findById(id).populate('customer', 'name phone').exec();
        if (!check)
            throw new common_1.NotFoundException('چک یافت نشد');
        return check;
    }
    async update(id, dto) {
        const payload = { ...dto };
        if (dto.dueDate)
            payload.dueDate = new Date(dto.dueDate);
        if (dto.status === 'paid' && !dto.paidAt)
            payload.paidAt = new Date();
        if (dto.paidAt)
            payload.paidAt = new Date(dto.paidAt);
        const check = await this.checkModel.findByIdAndUpdate(id, payload, { new: true }).exec();
        if (!check)
            throw new common_1.NotFoundException('چک یافت نشد');
        return check;
    }
    async remove(id) {
        const check = await this.checkModel.findByIdAndDelete(id).exec();
        if (!check)
            throw new common_1.NotFoundException('چک یافت نشد');
        return check;
    }
};
exports.ChecksService = ChecksService;
exports.ChecksService = ChecksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(check_schema_1.Check.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ChecksService);
//# sourceMappingURL=checks.service.js.map