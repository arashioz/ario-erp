import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RemindersService } from './reminders.service';
import { RemindersController } from './reminders.controller';
import { Reminder, ReminderSchema } from './reminder.schema';
import { FollowUp, FollowUpSchema } from '../follow-ups/follow-up.schema';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';
import { Check, CheckSchema } from '../checks/check.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Reminder.name, schema: ReminderSchema },
      { name: FollowUp.name, schema: FollowUpSchema },
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
      { name: Check.name, schema: CheckSchema },
    ]),
  ],
  controllers: [RemindersController],
  providers: [RemindersService],
  exports: [RemindersService],
})
export class RemindersModule {}
