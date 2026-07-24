import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SaleInvoicesService } from './sale-invoice.service';
import { SaleInvoicesController } from './sale-invoice.controller';
import { SaleInvoice, SaleInvoiceSchema } from './sale-invoice.schema';
import { ProductsModule } from '../../products/products.module';
import { CustomersModule } from '../../customers/customers.module';
import { MarketersModule } from '../../marketers/marketers.module';
import { FestivalsModule } from '../../festivals/festivals.module';
import { AccountingModule } from '../../accounting/accounting.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: SaleInvoice.name, schema: SaleInvoiceSchema }]),
    ProductsModule,
    CustomersModule,
    MarketersModule,
    FestivalsModule,
    AccountingModule,
  ],
  controllers: [SaleInvoicesController],
  providers: [SaleInvoicesService],
  exports: [SaleInvoicesService],
})
export class SaleInvoicesModule {}
