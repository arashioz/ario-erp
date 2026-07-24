import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SuppliersService } from './suppliers.service';
import { SuppliersController } from './suppliers.controller';
import { Supplier, SupplierSchema } from './supplier.schema';
import { PurchaseInvoice, PurchaseInvoiceSchema } from '../invoices/purchase/purchase-invoice.schema';
import { AccPayment, AccPaymentSchema } from '../accounting/schemas/payment.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Supplier.name, schema: SupplierSchema },
      { name: PurchaseInvoice.name, schema: PurchaseInvoiceSchema },
      { name: AccPayment.name, schema: AccPaymentSchema },
    ]),
  ],
  controllers: [SuppliersController],
  providers: [SuppliersService],
  exports: [SuppliersService],
})
export class SuppliersModule {}
