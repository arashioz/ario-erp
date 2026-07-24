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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const product_schema_1 = require("./product.schema");
let ProductsService = class ProductsService {
    productModel;
    constructor(productModel) {
        this.productModel = productModel;
    }
    async create(createProductDto) {
        const { stock: _ignored, ...rest } = createProductDto;
        const product = new this.productModel({ ...rest, stock: 0 });
        return product.save();
    }
    async findAll(search, category, lowStock) {
        const query = {};
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { barcode: { $regex: search, $options: 'i' } },
            ];
        }
        if (category) {
            query.category = category;
        }
        if (lowStock) {
            query.$expr = { $lte: ['$stock', '$minStock'] };
        }
        return this.productModel
            .find(query)
            .populate('category', 'name')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findOne(id) {
        const product = await this.productModel.findById(id).populate('category', 'name').exec();
        if (!product)
            throw new common_1.NotFoundException('محصول یافت نشد');
        return product;
    }
    async update(id, updateProductDto) {
        const { stock: _stock, ...safe } = updateProductDto;
        const product = await this.productModel
            .findByIdAndUpdate(id, safe, { new: true })
            .populate('category', 'name')
            .exec();
        if (!product)
            throw new common_1.NotFoundException('محصول یافت نشد');
        return product;
    }
    async remove(id) {
        const product = await this.productModel.findByIdAndDelete(id).exec();
        if (!product)
            throw new common_1.NotFoundException('محصول یافت نشد');
        return product;
    }
    async updateStock(id, quantity, type) {
        const product = await this.productModel.findById(id).exec();
        if (!product)
            throw new common_1.NotFoundException('محصول یافت نشد');
        if (type === 'add') {
            product.stock += quantity;
        }
        else {
            if (product.stock < quantity) {
                throw new common_1.NotFoundException('موجودی کافی نیست');
            }
            product.stock -= quantity;
        }
        return product.save();
    }
    async receivePurchase(id, quantity, unitPrice, costMode = 'weighted') {
        const product = await this.productModel.findById(id).exec();
        if (!product)
            throw new common_1.NotFoundException('محصول یافت نشد');
        if (!(quantity > 0))
            throw new common_1.BadRequestException('تعداد نامعتبر');
        if (unitPrice < 0)
            throw new common_1.BadRequestException('قیمت نامعتبر');
        const oldStock = Number(product.stock) || 0;
        const oldPrice = Number(product.purchasePrice) || 0;
        let newPrice;
        if (costMode === 'last' || oldStock <= 0) {
            newPrice = Math.round(unitPrice);
        }
        else {
            newPrice = Math.round((oldStock * oldPrice + quantity * unitPrice) / (oldStock + quantity));
        }
        product.stock = oldStock + quantity;
        product.purchasePrice = newPrice;
        product.lastPurchasePrice = Math.round(unitPrice);
        return product.save();
    }
    async useLastPurchasePrice(id) {
        const product = await this.productModel.findById(id).exec();
        if (!product)
            throw new common_1.NotFoundException('محصول یافت نشد');
        const last = Number(product.lastPurchasePrice);
        if (!(last > 0)) {
            throw new common_1.BadRequestException('هنوز فاکتور خریدی برای این محصول ثبت نشده');
        }
        product.purchasePrice = last;
        return product.save();
    }
    async getLowStock() {
        return this.productModel
            .find({ $expr: { $lte: ['$stock', '$minStock'] } })
            .populate('category', 'name')
            .sort({ stock: 1 })
            .exec();
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ProductsService);
//# sourceMappingURL=products.service.js.map