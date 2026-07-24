"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const stats_service_1 = require("./stats.service");
const stats_controller_1 = require("./stats.controller");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const product_schema_1 = require("../products/product.schema");
const customer_schema_1 = require("../customers/customer.schema");
const marketer_schema_1 = require("../marketers/marketer.schema");
const order_schema_1 = require("../orders/order.schema");
let StatsModule = class StatsModule {
};
exports.StatsModule = StatsModule;
exports.StatsModule = StatsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: sale_invoice_schema_1.SaleInvoice.name, schema: sale_invoice_schema_1.SaleInvoiceSchema },
                { name: product_schema_1.Product.name, schema: product_schema_1.ProductSchema },
                { name: customer_schema_1.Customer.name, schema: customer_schema_1.CustomerSchema },
                { name: marketer_schema_1.Marketer.name, schema: marketer_schema_1.MarketerSchema },
                { name: order_schema_1.Order.name, schema: order_schema_1.OrderSchema },
            ]),
        ],
        controllers: [stats_controller_1.StatsController],
        providers: [stats_service_1.StatsService],
        exports: [stats_service_1.StatsService],
    })
], StatsModule);
//# sourceMappingURL=stats.module.js.map