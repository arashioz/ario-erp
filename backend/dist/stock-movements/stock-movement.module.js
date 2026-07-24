"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockMovementsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const stock_movement_service_1 = require("./stock-movement.service");
const stock_movement_controller_1 = require("./stock-movement.controller");
const stock_movement_schema_1 = require("./stock-movement.schema");
const products_module_1 = require("../products/products.module");
const warehouses_module_1 = require("../warehouses/warehouses.module");
let StockMovementsModule = class StockMovementsModule {
};
exports.StockMovementsModule = StockMovementsModule;
exports.StockMovementsModule = StockMovementsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: stock_movement_schema_1.StockMovement.name, schema: stock_movement_schema_1.StockMovementSchema }]),
            products_module_1.ProductsModule,
            warehouses_module_1.WarehousesModule,
        ],
        controllers: [stock_movement_controller_1.StockMovementsController],
        providers: [stock_movement_service_1.StockMovementsService],
        exports: [stock_movement_service_1.StockMovementsService],
    })
], StockMovementsModule);
//# sourceMappingURL=stock-movement.module.js.map