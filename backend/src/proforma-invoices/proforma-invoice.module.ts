import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProformaInvoice, ProformaInvoiceSchema } from './proforma-invoice.schema';
import { ProformaInvoicesService } from './proforma-invoice.service';
import { ProformaInvoicesController } from './proforma-invoice.controller';
import { TaxModule } from '../tax/tax.module';
import { OfficialInvoicesModule } from '../official-invoices/official-invoice.module';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ProformaInvoice.name, schema: ProformaInvoiceSchema }]),
    TaxModule,
    forwardRef(() => OfficialInvoicesModule),
    AuditModule,
  ],
  controllers: [ProformaInvoicesController],
  providers: [ProformaInvoicesService],
  exports: [ProformaInvoicesService],
})
export class ProformaInvoicesModule {}
