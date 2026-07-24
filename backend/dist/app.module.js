"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const categories_module_1 = require("./categories/categories.module");
const products_module_1 = require("./products/products.module");
const customers_module_1 = require("./customers/customers.module");
const warehouses_module_1 = require("./warehouses/warehouses.module");
const stock_movement_module_1 = require("./stock-movements/stock-movement.module");
const purchase_invoice_module_1 = require("./invoices/purchase/purchase-invoice.module");
const orders_module_1 = require("./orders/orders.module");
const sale_invoice_module_1 = require("./invoices/sale/sale-invoice.module");
const marketers_module_1 = require("./marketers/marketers.module");
const stats_module_1 = require("./stats/stats.module");
const uploads_module_1 = require("./uploads/uploads.module");
const checks_module_1 = require("./checks/checks.module");
const targets_module_1 = require("./targets/targets.module");
const sales_plans_module_1 = require("./sales-plans/sales-plans.module");
const follow_ups_module_1 = require("./follow-ups/follow-ups.module");
const festivals_module_1 = require("./festivals/festivals.module");
const accounting_module_1 = require("./accounting/accounting.module");
const backup_module_1 = require("./backup/backup.module");
const reminders_module_1 = require("./reminders/reminders.module");
const company_module_1 = require("./company/company.module");
const tax_module_1 = require("./tax/tax.module");
const official_invoice_module_1 = require("./official-invoices/official-invoice.module");
const proforma_invoice_module_1 = require("./proforma-invoices/proforma-invoice.module");
const moodian_module_1 = require("./moodian/moodian.module");
const audit_module_1 = require("./audit/audit.module");
const rbac_module_1 = require("./rbac/rbac.module");
const app_settings_module_1 = require("./app-settings/app-settings.module");
const marketer_carts_module_1 = require("./marketer-carts/marketer-carts.module");
const suppliers_module_1 = require("./suppliers/suppliers.module");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', 'uploads'),
                serveRoot: '/uploads/',
            }),
            mongoose_1.MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/ario_db'),
            categories_module_1.CategoriesModule,
            products_module_1.ProductsModule,
            customers_module_1.CustomersModule,
            warehouses_module_1.WarehousesModule,
            stock_movement_module_1.StockMovementsModule,
            purchase_invoice_module_1.PurchaseInvoicesModule,
            sale_invoice_module_1.SaleInvoicesModule,
            orders_module_1.OrdersModule,
            marketers_module_1.MarketersModule,
            stats_module_1.StatsModule,
            uploads_module_1.UploadsModule,
            checks_module_1.ChecksModule,
            targets_module_1.TargetsModule,
            sales_plans_module_1.SalesPlansModule,
            festivals_module_1.FestivalsModule,
            follow_ups_module_1.FollowUpsModule,
            accounting_module_1.AccountingModule,
            backup_module_1.BackupModule,
            reminders_module_1.RemindersModule,
            company_module_1.CompanyModule,
            tax_module_1.TaxModule,
            official_invoice_module_1.OfficialInvoicesModule,
            proforma_invoice_module_1.ProformaInvoicesModule,
            moodian_module_1.MoodianModule,
            audit_module_1.AuditModule,
            rbac_module_1.RbacModule,
            app_settings_module_1.AppSettingsModule,
            marketer_carts_module_1.MarketerCartsModule,
            suppliers_module_1.SuppliersModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map