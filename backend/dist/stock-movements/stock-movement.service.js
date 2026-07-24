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
exports.StockMovementsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const stock_movement_schema_1 = require("./stock-movement.schema");
const products_service_1 = require("../products/products.service");
let StockMovementsService = class StockMovementsService {
    stockMovementModel;
    productsService;
    constructor(stockMovementModel, productsService) {
        this.stockMovementModel = stockMovementModel;
        this.productsService = productsService;
    }
    async create(createStockMovementDto) {
        const { product, type, quantity, warehouse, referenceId, note } = createStockMovementDto;
        const productDoc = await this.productsService.findOne(product);
        let remainingStock = productDoc.stock;
        if (type === stock_movement_schema_1.MovementType.PURCHASE || type === stock_movement_schema_1.MovementType.RETURN) {
            remainingStock += quantity;
        }
        else if (type === stock_movement_schema_1.MovementType.SALE || type === stock_movement_schema_1.MovementType.TRANSFER) {
            if (productDoc.stock < quantity) {
                throw new common_1.BadRequestException('موجودی کافی نیست');
            }
            remainingStock -= quantity;
        }
        else if (type === stock_movement_schema_1.MovementType.ADJUSTMENT) {
            remainingStock = quantity;
        }
        const stockDiff = remainingStock - productDoc.stock;
        if (stockDiff > 0) {
            await this.productsService.updateStock(product, stockDiff, 'add');
        }
        else if (stockDiff < 0) {
            await this.productsService.updateStock(product, Math.abs(stockDiff), 'subtract');
        }
        const movement = new this.stockMovementModel({
            product,
            type,
            quantity,
            remainingStock,
            warehouse,
            referenceId,
            note,
        });
        return movement.save();
    }
    async findAll(product, warehouse, type) {
        const query = {};
        if (product)
            query.product = product;
        if (warehouse)
            query.warehouse = warehouse;
        if (type)
            query.type = type;
        return this.stockMovementModel
            .find(query)
            .populate('product', 'name')
            .populate('warehouse', 'name')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findOne(id) {
        const movement = await this.stockMovementModel.findById(id).populate('product', 'name').populate('warehouse', 'name').exec();
        if (!movement)
            throw new common_1.NotFoundException('حرکتی انبار یافت نشد');
        return movement;
    }
};
exports.StockMovementsService = StockMovementsService;
exports.StockMovementsService = StockMovementsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(stock_movement_schema_1.StockMovement.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService])
], StockMovementsService);
//# sourceMappingURL=stock-movement.service.js.map