"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarketerCartsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const marketer_cart_schema_1 = require("./marketer-cart.schema");
const marketer_carts_service_1 = require("./marketer-carts.service");
const marketer_carts_controller_1 = require("./marketer-carts.controller");
let MarketerCartsModule = class MarketerCartsModule {
};
exports.MarketerCartsModule = MarketerCartsModule;
exports.MarketerCartsModule = MarketerCartsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: marketer_cart_schema_1.MarketerCart.name, schema: marketer_cart_schema_1.MarketerCartSchema }]),
        ],
        controllers: [marketer_carts_controller_1.MarketerCartsController],
        providers: [marketer_carts_service_1.MarketerCartsService],
        exports: [marketer_carts_service_1.MarketerCartsService],
    })
], MarketerCartsModule);
//# sourceMappingURL=marketer-carts.module.js.map