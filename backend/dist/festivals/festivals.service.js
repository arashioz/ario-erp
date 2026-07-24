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
exports.FestivalsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const festival_schema_1 = require("./festival.schema");
let FestivalsService = class FestivalsService {
    festivalModel;
    constructor(festivalModel) {
        this.festivalModel = festivalModel;
    }
    validate(dto) {
        if (dto.startDate && dto.endDate && new Date(dto.startDate) > new Date(dto.endDate)) {
            throw new common_1.BadRequestException('تاریخ شروع نمی‌تواند بعد از پایان باشد');
        }
        const model = dto.pricingModel;
        if (model === 'package') {
            if (!dto.packageRules?.length) {
                throw new common_1.BadRequestException('برای جشنواره پکیجی حداقل یک قانون لازم است');
            }
        }
        if (model === 'fixed') {
            if (!dto.fixedPrices?.length) {
                throw new common_1.BadRequestException('برای جشنواره قیمت ثابت حداقل یک محصول لازم است');
            }
        }
    }
    async create(dto) {
        this.validate(dto);
        const festival = new this.festivalModel({
            ...dto,
            startDate: new Date(dto.startDate),
            endDate: new Date(dto.endDate),
            discountPercent: dto.discountPercent ?? 0,
            fixedPrices: dto.fixedPrices || [],
            packageRules: dto.packageRules || [],
            customerType: dto.customerType || 'both',
            priority: dto.priority ?? 0,
            isActive: dto.isActive ?? true,
        });
        return festival.save();
    }
    async findAll(opts) {
        const query = {};
        if (opts?.activeOnly)
            query.isActive = true;
        if (opts?.currentOnly) {
            const now = new Date();
            query.isActive = true;
            query.startDate = { $lte: now };
            query.endDate = { $gte: now };
        }
        return this.festivalModel
            .find(query)
            .populate('fixedPrices.product', 'name unit')
            .populate('packageRules.items.product', 'name unit')
            .populate('linkedSalesPlan', 'name pricingModel')
            .sort({ priority: -1, startDate: -1 })
            .exec();
    }
    async findOne(id) {
        const festival = await this.festivalModel
            .findById(id)
            .populate('fixedPrices.product', 'name unit purchasePrice')
            .populate('packageRules.items.product', 'name unit purchasePrice')
            .populate('linkedSalesPlan', 'name pricingModel')
            .exec();
        if (!festival)
            throw new common_1.NotFoundException('جشنواره یافت نشد');
        return festival;
    }
    async update(id, dto) {
        this.validate(dto);
        const payload = { ...dto };
        if (dto.startDate)
            payload.startDate = new Date(dto.startDate);
        if (dto.endDate)
            payload.endDate = new Date(dto.endDate);
        const festival = await this.festivalModel
            .findByIdAndUpdate(id, payload, { new: true })
            .populate('fixedPrices.product', 'name unit')
            .populate('packageRules.items.product', 'name unit')
            .exec();
        if (!festival)
            throw new common_1.NotFoundException('جشنواره یافت نشد');
        return festival;
    }
    async remove(id) {
        const festival = await this.festivalModel.findByIdAndDelete(id).exec();
        if (!festival)
            throw new common_1.NotFoundException('جشنواره یافت نشد');
        return { deleted: true };
    }
    async getActiveAt(date = new Date(), customerType) {
        const query = {
            isActive: true,
            startDate: { $lte: date },
            endDate: { $gte: date },
        };
        if (customerType) {
            query.customerType = { $in: [customerType, 'both'] };
        }
        return this.festivalModel
            .find(query)
            .populate('fixedPrices.product', 'name unit')
            .populate('packageRules.items.product', 'name unit')
            .sort({ priority: -1 })
            .exec();
    }
};
exports.FestivalsService = FestivalsService;
exports.FestivalsService = FestivalsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(festival_schema_1.Festival.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], FestivalsService);
//# sourceMappingURL=festivals.service.js.map