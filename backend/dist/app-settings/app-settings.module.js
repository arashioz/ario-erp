"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppSettingsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const app_settings_schema_1 = require("./app-settings.schema");
const app_settings_service_1 = require("./app-settings.service");
const app_settings_controller_1 = require("./app-settings.controller");
let AppSettingsModule = class AppSettingsModule {
};
exports.AppSettingsModule = AppSettingsModule;
exports.AppSettingsModule = AppSettingsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: app_settings_schema_1.AppSettings.name, schema: app_settings_schema_1.AppSettingsSchema }]),
        ],
        controllers: [app_settings_controller_1.AppSettingsController],
        providers: [app_settings_service_1.AppSettingsService],
        exports: [app_settings_service_1.AppSettingsService],
    })
], AppSettingsModule);
//# sourceMappingURL=app-settings.module.js.map