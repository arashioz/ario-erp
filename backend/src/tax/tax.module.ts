import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TaxSettings, TaxSettingsSchema } from './schemas/tax-settings.schema';
import { FiscalYear, FiscalYearSchema } from './schemas/fiscal-year.schema';
import { TaxHistory, TaxHistorySchema } from './schemas/tax-history.schema';
import { TaxService } from './tax.service';
import { TaxController } from './tax.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TaxSettings.name, schema: TaxSettingsSchema },
      { name: FiscalYear.name, schema: FiscalYearSchema },
      { name: TaxHistory.name, schema: TaxHistorySchema },
    ]),
  ],
  controllers: [TaxController],
  providers: [TaxService],
  exports: [TaxService],
})
export class TaxModule {}
