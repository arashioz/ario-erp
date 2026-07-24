import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StatsService } from './stats.service';
import { StatsController } from './stats.controller';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';
import { Product, ProductSchema } from '../products/product.schema';
import { Customer, CustomerSchema } from '../customers/customer.schema';
import { Marketer, MarketerSchema } from '../marketers/marketer.schema';
import { Order, OrderSchema } from '../orders/order.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
      { name: Product.name, schema: ProductSchema },
      { name: Customer.name, schema: CustomerSchema },
      { name: Marketer.name, schema: MarketerSchema },
      { name: Order.name, schema: OrderSchema },
    ]),
  ],
  controllers: [StatsController],
  providers: [StatsService],
  exports: [StatsService],
})
export class StatsModule {}
