"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarketersModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const marketers_service_1 = require("./marketers.service");
const marketers_controller_1 = require("./marketers.controller");
const marketer_schema_1 = require("./marketer.schema");
let MarketersModule = class MarketersModule {
};
exports.MarketersModule = MarketersModule;
exports.MarketersModule = MarketersModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forFeature([{ name: marketer_schema_1.Marketer.name, schema: marketer_schema_1.MarketerSchema }])],
        controllers: [marketers_controller_1.MarketersController],
        providers: [marketers_service_1.MarketersService],
        exports: [marketers_service_1.MarketersService],
    })
], MarketersModule);
//# sourceMappingURL=marketers.module.js.map