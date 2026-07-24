import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OfficialInvoice, OfficialInvoiceSchema } from './official-invoice.schema';
import { OfficialInvoicesService } from './official-invoice.service';
import { OfficialInvoicesController } from './official-invoice.controller';
import { TaxModule } from '../tax/tax.module';
import { CompanyModule } from '../company/company.module';
import { AccountingModule } from '../accounting/accounting.module';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: OfficialInvoice.name, schema: OfficialInvoiceSchema }]),
    TaxModule,
    CompanyModule,
    AccountingModule,
    AuditModule,
  ],
  controllers: [OfficialInvoicesController],
  providers: [OfficialInvoicesService],
  exports: [OfficialInvoicesService],
})
export class OfficialInvoicesModule {}
