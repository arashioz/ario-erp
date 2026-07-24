import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FollowUp, FollowUpSchema } from './follow-up.schema';
import { FollowUpsService } from './follow-ups.service';
import { FollowUpsController } from './follow-ups.controller';
import { Customer, CustomerSchema } from '../customers/customer.schema';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FollowUp.name, schema: FollowUpSchema },
      { name: Customer.name, schema: CustomerSchema },
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
    ]),
  ],
  controllers: [FollowUpsController],
  providers: [FollowUpsService],
  exports: [FollowUpsService],
})
export class FollowUpsModule {}
