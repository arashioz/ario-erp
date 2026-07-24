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
exports.WarehousesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const warehouse_schema_1 = require("./warehouse.schema");
let WarehousesService = class WarehousesService {
    warehouseModel;
    constructor(warehouseModel) {
        this.warehouseModel = warehouseModel;
    }
    async create(createWarehouseDto) {
        const warehouse = new this.warehouseModel(createWarehouseDto);
        return warehouse.save();
    }
    async findAll(search) {
        const query = search ? { name: { $regex: search, $options: 'i' } } : {};
        return this.warehouseModel.find(query).sort({ name: 1 }).exec();
    }
    async findOne(id) {
        const warehouse = await this.warehouseModel.findById(id).exec();
        if (!warehouse)
            throw new common_1.NotFoundException('انبار یافت نشد');
        return warehouse;
    }
    async update(id, updateWarehouseDto) {
        const warehouse = await this.warehouseModel.findByIdAndUpdate(id, updateWarehouseDto, { new: true }).exec();
        if (!warehouse)
            throw new common_1.NotFoundException('انبار یافت نشد');
        return warehouse;
    }
    async remove(id) {
        const warehouse = await this.warehouseModel.findByIdAndDelete(id).exec();
        if (!warehouse)
            throw new common_1.NotFoundException('انبار یافت نشد');
        return warehouse;
    }
};
exports.WarehousesService = WarehousesService;
exports.WarehousesService = WarehousesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(warehouse_schema_1.Warehouse.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], WarehousesService);
//# sourceMappingURL=warehouses.service.js.map