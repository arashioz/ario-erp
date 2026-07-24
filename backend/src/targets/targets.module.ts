import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TargetsService } from './targets.service';
import { TargetsController } from './targets.controller';
import { Target, TargetSchema } from './target.schema';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Target.name, schema: TargetSchema },
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
    ]),
  ],
  controllers: [TargetsController],
  providers: [TargetsService],
  exports: [TargetsService],
})
export class TargetsModule {}
