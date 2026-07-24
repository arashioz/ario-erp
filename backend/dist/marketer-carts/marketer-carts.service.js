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
exports.MarketerCartsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const marketer_cart_schema_1 = require("./marketer-cart.schema");
let MarketerCartsService = class MarketerCartsService {
    cartModel;
    constructor(cartModel) {
        this.cartModel = cartModel;
    }
    async upsert(dto) {
        if (dto.status === marketer_cart_schema_1.MarketerCartStatus.CONVERTED) {
            await this.markConverted(dto.marketerId, dto.customerPhone);
            return { success: true };
        }
        const phone = dto.customerPhone?.trim();
        const hasItems = (dto.items || []).length > 0;
        if (!hasItems && !phone) {
            return null;
        }
        const filter = {
            marketer: new mongoose_2.Types.ObjectId(dto.marketerId),
            status: marketer_cart_schema_1.MarketerCartStatus.ACTIVE,
        };
        if (phone)
            filter.customerPhone = phone;
        const payload = {
            marketer: new mongoose_2.Types.ObjectId(dto.marketerId),
            customerPhone: phone,
            customerName: dto.customerName?.trim(),
            customer: dto.customerId ? new mongoose_2.Types.ObjectId(dto.customerId) : undefined,
            saleType: dto.saleType || 'wholesale',
            items: (dto.items || []).map((it) => ({
                productId: new mongoose_2.Types.ObjectId(it.productId),
                productName: it.productName,
                quantity: it.quantity,
                unitPrice: it.unitPrice,
                image: it.image,
            })),
            totalAmount: dto.totalAmount || 0,
            notes: dto.notes,
            address: dto.address,
            coords: dto.coords,
            salesPlan: dto.salesPlan,
            discountPercent: dto.discountPercent || 0,
            lastActivityAt: new Date(),
            status: hasItems ? marketer_cart_schema_1.MarketerCartStatus.ACTIVE : marketer_cart_schema_1.MarketerCartStatus.ABANDONED,
        };
        if (!hasItems) {
            await this.cartModel.updateMany(filter, {
                $set: { status: marketer_cart_schema_1.MarketerCartStatus.ABANDONED, lastActivityAt: new Date() },
            });
            return null;
        }
        const existing = await this.cartModel.findOne(filter).exec();
        if (existing) {
            Object.assign(existing, payload);
            return existing.save();
        }
        return this.cartModel.create(payload);
    }
    async findAll(query) {
        const filter = {};
        if (query.marketerId)
            filter.marketer = new mongoose_2.Types.ObjectId(query.marketerId);
        if (query.customerPhone)
            filter.customerPhone = query.customerPhone.trim();
        if (query.status)
            filter.status = query.status;
        return this.cartModel
            .find(filter)
            .sort({ lastActivityAt: -1 })
            .limit(50)
            .exec();
    }
    async findOne(id) {
        const cart = await this.cartModel.findById(id).exec();
        if (!cart)
            throw new common_1.NotFoundException('سبد یافت نشد');
        return cart;
    }
    async markConverted(marketerId, customerPhone) {
        const filter = {
            marketer: new mongoose_2.Types.ObjectId(marketerId),
            status: { $in: [marketer_cart_schema_1.MarketerCartStatus.ACTIVE, marketer_cart_schema_1.MarketerCartStatus.ABANDONED] },
        };
        if (customerPhone)
            filter.customerPhone = customerPhone.trim();
        await this.cartModel.updateMany(filter, {
            $set: { status: marketer_cart_schema_1.MarketerCartStatus.CONVERTED, lastActivityAt: new Date() },
        });
    }
    async markStaleAbandoned() {
        const cutoff = new Date(Date.now() - 60 * 60 * 1000);
        await this.cartModel.updateMany({ status: marketer_cart_schema_1.MarketerCartStatus.ACTIVE, lastActivityAt: { $lt: cutoff } }, { $set: { status: marketer_cart_schema_1.MarketerCartStatus.ABANDONED } });
    }
};
exports.MarketerCartsService = MarketerCartsService;
exports.MarketerCartsService = MarketerCartsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(marketer_cart_schema_1.MarketerCart.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], MarketerCartsService);
//# sourceMappingURL=marketer-carts.service.js.map