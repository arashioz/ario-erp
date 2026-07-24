import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SalesPlansService } from './sales-plans.service';
import { SalesPlansController } from './sales-plans.controller';
import { SalesPlan, SalesPlanSchema } from './sales-plan.schema';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';
import { Product, ProductSchema } from '../products/product.schema';
import { Customer, CustomerSchema } from '../customers/customer.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SalesPlan.name, schema: SalesPlanSchema },
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
      { name: Product.name, schema: ProductSchema },
      { name: Customer.name, schema: CustomerSchema },
    ]),
  ],
  controllers: [SalesPlansController],
  providers: [SalesPlansService],
  exports: [SalesPlansService],
})
export class SalesPlansModule {}
