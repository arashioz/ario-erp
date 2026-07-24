import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { CustomersModule } from './customers/customers.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { StockMovementsModule } from './stock-movements/stock-movement.module';
import { PurchaseInvoicesModule } from './invoices/purchase/purchase-invoice.module';
import { OrdersModule } from './orders/orders.module';
import { SaleInvoicesModule } from './invoices/sale/sale-invoice.module';
import { MarketersModule } from './marketers/marketers.module';
import { StatsModule } from './stats/stats.module';
import { UploadsModule } from './uploads/uploads.module';
import { ChecksModule } from './checks/checks.module';
import { TargetsModule } from './targets/targets.module';
import { SalesPlansModule } from './sales-plans/sales-plans.module';
import { FollowUpsModule } from './follow-ups/follow-ups.module';
import { FestivalsModule } from './festivals/festivals.module';
import { AccountingModule } from './accounting/accounting.module';
import { BackupModule } from './backup/backup.module';
import { RemindersModule } from './reminders/reminders.module';
import { CompanyModule } from './company/company.module';
import { TaxModule } from './tax/tax.module';
import { OfficialInvoicesModule } from './official-invoices/official-invoice.module';
import { ProformaInvoicesModule } from './proforma-invoices/proforma-invoice.module';
import { MoodianModule } from './moodian/moodian.module';
import { AuditModule } from './audit/audit.module';
import { RbacModule } from './rbac/rbac.module';
import { AppSettingsModule } from './app-settings/app-settings.module';
import { MarketerCartsModule } from './marketer-carts/marketer-carts.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { DbExplorerModule } from './db-explorer/db-explorer.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads/',
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/ario_db'),
    CategoriesModule,
    ProductsModule,
    CustomersModule,
    WarehousesModule,
    StockMovementsModule,
    PurchaseInvoicesModule,
    SaleInvoicesModule,
    OrdersModule,
    MarketersModule,
    StatsModule,
    UploadsModule,
    ChecksModule,
    TargetsModule,
    SalesPlansModule,
    FestivalsModule,
    FollowUpsModule,
    AccountingModule,
    BackupModule,
    RemindersModule,
    CompanyModule,
    TaxModule,
    OfficialInvoicesModule,
    ProformaInvoicesModule,
    MoodianModule,
    AuditModule,
    RbacModule,
    AppSettingsModule,
    MarketerCartsModule,
    SuppliersModule,
    DbExplorerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
