import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MoodianCredentials, MoodianCredentialsSchema } from './schemas/moodian-credentials.schema';
import { MoodianSubmission, MoodianSubmissionSchema } from './schemas/moodian-submission.schema';
import { MoodianLog, MoodianLogSchema } from './schemas/moodian-log.schema';
import { OfficialInvoice, OfficialInvoiceSchema } from '../official-invoices/official-invoice.schema';
import { MoodianService } from './moodian.service';
import { MoodianController } from './moodian.controller';
import { MoodianHttpProvider } from './providers/moodian-http.provider';
import { MOODIAN_API_PROVIDER } from './providers/moodian-api.provider';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MoodianCredentials.name, schema: MoodianCredentialsSchema },
      { name: MoodianSubmission.name, schema: MoodianSubmissionSchema },
      { name: MoodianLog.name, schema: MoodianLogSchema },
      { name: OfficialInvoice.name, schema: OfficialInvoiceSchema },
    ]),
    AuditModule,
  ],
  controllers: [MoodianController],
  providers: [
    MoodianService,
    MoodianHttpProvider,
    { provide: MOODIAN_API_PROVIDER, useExisting: MoodianHttpProvider },
  ],
  exports: [MoodianService],
})
export class MoodianModule {}
