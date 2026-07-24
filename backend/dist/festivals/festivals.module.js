"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FestivalsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const festivals_service_1 = require("./festivals.service");
const festivals_controller_1 = require("./festivals.controller");
const festival_schema_1 = require("./festival.schema");
let FestivalsModule = class FestivalsModule {
};
exports.FestivalsModule = FestivalsModule;
exports.FestivalsModule = FestivalsModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forFeature([{ name: festival_schema_1.Festival.name, schema: festival_schema_1.FestivalSchema }])],
        controllers: [festivals_controller_1.FestivalsController],
        providers: [festivals_service_1.FestivalsService],
        exports: [festivals_service_1.FestivalsService],
    })
], FestivalsModule);
//# sourceMappingURL=festivals.module.js.map