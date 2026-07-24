import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { Customer, CustomerSchema } from './customer.schema';
import { CustomerGradingService } from './customer-grading.service';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Customer.name, schema: CustomerSchema },
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
    ]),
  ],
  controllers: [CustomersController],
  providers: [CustomersService, CustomerGradingService],
  exports: [CustomersService, CustomerGradingService],
})
export class CustomersModule {}
