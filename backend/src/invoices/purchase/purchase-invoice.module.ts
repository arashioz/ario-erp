import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PurchaseInvoicesService } from './purchase-invoice.service';
import { PurchaseInvoicesController } from './purchase-invoice.controller';
import { PurchaseInvoice, PurchaseInvoiceSchema } from './purchase-invoice.schema';
import { ProductsModule } from '../../products/products.module';
import { AccountingModule } from '../../accounting/accounting.module';
import { SuppliersModule } from '../../suppliers/suppliers.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: PurchaseInvoice.name, schema: PurchaseInvoiceSchema }]),
    ProductsModule,
    AccountingModule,
    SuppliersModule,
  ],
  controllers: [PurchaseInvoicesController],
  providers: [PurchaseInvoicesService],
  exports: [PurchaseInvoicesService],
})
export class PurchaseInvoicesModule {}
