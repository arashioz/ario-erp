import { BadRequestException, Inject, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  MoodianCredentials,
  MoodianCredentialsDocument,
} from './schemas/moodian-credentials.schema';
import {
  MoodianSubmission,
  MoodianSubmissionDocument,
  MoodianSubmissionStatus,
} from './schemas/moodian-submission.schema';
import { MoodianLog, MoodianLogDocument, MoodianLogKind } from './schemas/moodian-log.schema';
import { OfficialInvoice, OfficialInvoiceDocument } from '../official-invoices/official-invoice.schema';
import { decryptSecret, encryptSecret } from './providers/crypto.util';
import {
  MOODIAN_API_PROVIDER,
  type MoodianApiProvider,
} from './providers/moodian-api.provider';
import { UpdateMoodianCredentialsDto, MoodianWebhookDto } from './dto/moodian.dto';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class MoodianService implements OnModuleInit {
  constructor(
    @InjectModel(MoodianCredentials.name)
    private readonly credModel: Model<MoodianCredentialsDocument>,
    @InjectModel(MoodianSubmission.name)
    private readonly submissionModel: Model<MoodianSubmissionDocument>,
    @InjectModel(MoodianLog.name)
    private readonly logModel: Model<MoodianLogDocument>,
    @InjectModel(OfficialInvoice.name)
    private readonly officialModel: Model<OfficialInvoiceDocument>,
    @Inject(MOODIAN_API_PROVIDER) private readonly api: MoodianApiProvider,
    private readonly auditService: AuditService,
  ) {}

  async onModuleInit() {
    const count = await this.credModel.countDocuments();
    if (count === 0) {
      await this.credModel.create({
        key: 'default',
        sandbox: true,
        enabled: false,
        apiBaseUrl: process.env.MOODIAN_API_BASE_URL || '',
        submitPath: process.env.MOODIAN_SUBMIT_PATH || '/api/v1/invoices',
        inquiryPath: process.env.MOODIAN_INQUIRY_PATH || '/api/v1/invoices',
      });
    }
  }

  private async getCredDoc() {
    let doc = await this.credModel.findOne({ key: 'default' });
    if (!doc) {
      doc = await this.credModel.create({ key: 'default', sandbox: true, enabled: false });
    }
    return doc;
  }

  async getCredentialsPublic() {
    const doc = await this.getCredDoc();
    return {
      key: doc.key,
      apiBaseUrl: doc.apiBaseUrl,
      submitPath: doc.submitPath,
      inquiryPath: doc.inquiryPath,
      sandbox: doc.sandbox,
      enabled: doc.enabled,
      notes: doc.notes,
      hasClientId: Boolean(doc.clientIdEncrypted),
      hasClientSecret: Boolean(doc.clientSecretEncrypted),
      hasApiToken: Boolean(doc.apiTokenEncrypted),
      hasCertificate: Boolean(doc.certificatePemEncrypted),
      hasPrivateKey: Boolean(doc.privateKeyEncrypted),
      updatedAt: (doc as any).updatedAt,
    };
  }

  async updateCredentials(dto: UpdateMoodianCredentialsDto) {
    const doc = await this.getCredDoc();
    if (dto.clientId !== undefined) doc.clientIdEncrypted = encryptSecret(dto.clientId);
    if (dto.clientSecret !== undefined) doc.clientSecretEncrypted = encryptSecret(dto.clientSecret);
    if (dto.apiToken !== undefined) doc.apiTokenEncrypted = encryptSecret(dto.apiToken);
    if (dto.certificatePem !== undefined) doc.certificatePemEncrypted = encryptSecret(dto.certificatePem);
    if (dto.privateKey !== undefined) doc.privateKeyEncrypted = encryptSecret(dto.privateKey);
    if (dto.apiBaseUrl !== undefined) doc.apiBaseUrl = dto.apiBaseUrl;
    if (dto.submitPath !== undefined) doc.submitPath = dto.submitPath;
    if (dto.inquiryPath !== undefined) doc.inquiryPath = dto.inquiryPath;
    if (dto.sandbox !== undefined) doc.sandbox = dto.sandbox;
    if (dto.enabled !== undefined) doc.enabled = dto.enabled;
    if (dto.notes !== undefined) doc.notes = dto.notes;
    await doc.save();

    await this.logModel.create({
      kind: MoodianLogKind.CONFIG,
      message: 'به‌روزرسانی تنظیمات/اعتبارنامه سامانه مودیان',
    });
    await this.auditService.log({
      action: 'moodian.credentials_update',
      entityType: 'MoodianCredentials',
      entityId: String(doc._id),
    });

    return this.getCredentialsPublic();
  }

  async enqueue(officialInvoiceId: string) {
    const invoice = await this.officialModel.findOne({
      _id: officialInvoiceId,
      isDeleted: { $ne: true },
    });
    if (!invoice) throw new NotFoundException('فاکتور رسمی یافت نشد');

    const existing = await this.submissionModel.findOne({
      officialInvoiceId: invoice._id,
      isDeleted: { $ne: true },
      status: {
        $in: [
          MoodianSubmissionStatus.QUEUED,
          MoodianSubmissionStatus.PENDING,
          MoodianSubmissionStatus.SUBMITTED,
          MoodianSubmissionStatus.ACCEPTED,
        ],
      },
    });
    if (existing) return existing;

    const payload = this.buildPayload(invoice);
    const sub = await this.submissionModel.create({
      officialInvoiceId: invoice._id,
      invoiceNumber: invoice.invoiceNumber,
      status: MoodianSubmissionStatus.QUEUED,
      requestPayload: payload,
      nextRetryAt: new Date(),
    });

    invoice.moodianSubmissionId = sub._id as Types.ObjectId;
    invoice.moodianStatus = MoodianSubmissionStatus.QUEUED;
    await invoice.save();

    await this.logModel.create({
      kind: MoodianLogKind.TRANSMISSION,
      submissionId: sub._id,
      message: `صف ارسال: ${invoice.invoiceNumber}`,
    });

    return sub;
  }

  private buildPayload(invoice: OfficialInvoiceDocument) {
    return {
      invoiceNumber: invoice.invoiceNumber,
      fiscalYear: invoice.fiscalYear,
      sequentialNumber: invoice.sequentialNumber,
      invoiceDate: invoice.invoiceDate,
      seller: {
        name: invoice.companyName,
        nationalId: invoice.companyNationalId,
        economicCode: invoice.companyEconomicCode,
        postalCode: invoice.companyPostalCode,
        address: invoice.companyAddress,
      },
      buyer: {
        name: invoice.customerName,
        nationalId: invoice.customerNationalId,
        economicCode: invoice.customerEconomicCode,
        postalCode: invoice.customerPostalCode,
        address: invoice.customerAddress,
        phone: invoice.customerPhone,
      },
      items: invoice.items,
      amounts: {
        subtotal: invoice.subtotal,
        discountTotal: invoice.discountTotal,
        taxTotal: invoice.taxTotal,
        vatTotal: invoice.vatTotal,
        shippingCost: invoice.shippingCost,
        finalAmount: invoice.finalAmount,
        currency: invoice.currency,
      },
    };
  }

  async processQueue(limit = 10) {
    const now = new Date();
    const due = await this.submissionModel
      .find({
        isDeleted: { $ne: true },
        status: { $in: [MoodianSubmissionStatus.QUEUED, MoodianSubmissionStatus.FAILED, MoodianSubmissionStatus.PENDING] },
        $or: [{ nextRetryAt: { $lte: now } }, { nextRetryAt: null }],
        attempts: { $lt: 5 },
      })
      .limit(limit)
      .exec();

    const results = [];
    for (const sub of due) {
      results.push(await this.attemptSubmit(String(sub._id)));
    }
    return { processed: results.length, results };
  }

  async attemptSubmit(submissionId: string) {
    const sub = await this.submissionModel.findById(submissionId);
    if (!sub || sub.isDeleted) throw new NotFoundException('ارسال یافت نشد');

    if (sub.attempts >= sub.maxAttempts) {
      sub.status = MoodianSubmissionStatus.FAILED;
      sub.lastError = 'حداکثر تلاش‌ها تمام شد';
      await sub.save();
      return sub;
    }

    const cred = await this.getCredDoc();
    if (!cred.enabled && !cred.sandbox) {
      throw new BadRequestException('سامانه مودیان غیرفعال است');
    }

    sub.attempts += 1;
    sub.lastAttemptAt = new Date();
    sub.status = MoodianSubmissionStatus.PENDING;
    await sub.save();

    const result = await this.api.submit({
      invoiceNumber: sub.invoiceNumber || '',
      payload: sub.requestPayload || {},
      apiBaseUrl: cred.apiBaseUrl,
      submitPath: cred.submitPath,
      token: decryptSecret(cred.apiTokenEncrypted || ''),
      clientId: decryptSecret(cred.clientIdEncrypted || ''),
      clientSecret: decryptSecret(cred.clientSecretEncrypted || ''),
      sandbox: cred.sandbox,
    });

    sub.responsePayload = result.response;
    sub.lastError = result.error;

    if (result.ok) {
      sub.status =
        result.status === 'accepted'
          ? MoodianSubmissionStatus.ACCEPTED
          : result.status === 'rejected'
            ? MoodianSubmissionStatus.REJECTED
            : MoodianSubmissionStatus.SUBMITTED;
      sub.externalUid = result.externalUid;
      sub.taxId = result.taxId;
      sub.nextRetryAt = undefined;
    } else {
      sub.status = MoodianSubmissionStatus.FAILED;
      const backoffMin = Math.min(60, Math.pow(2, sub.attempts));
      sub.nextRetryAt = new Date(Date.now() + backoffMin * 60_000);
      await this.logModel.create({
        kind: MoodianLogKind.ERROR,
        submissionId: sub._id,
        message: result.error || 'خطای ارسال',
        details: result.response,
      });
      await this.logModel.create({
        kind: MoodianLogKind.RETRY,
        submissionId: sub._id,
        message: `زمان تلاش بعدی: ${sub.nextRetryAt.toISOString()}`,
      });
    }

    await sub.save();

    await this.officialModel.updateOne(
      { _id: sub.officialInvoiceId },
      { $set: { moodianStatus: sub.status, moodianSubmissionId: sub._id } },
    );

    await this.logModel.create({
      kind: MoodianLogKind.TRANSMISSION,
      submissionId: sub._id,
      message: `نتیجه ارسال: ${sub.status}`,
      details: { externalUid: sub.externalUid, error: sub.lastError },
    });

    return sub;
  }

  async retry(submissionId: string) {
    const sub = await this.submissionModel.findById(submissionId);
    if (!sub) throw new NotFoundException('ارسال یافت نشد');
    sub.nextRetryAt = new Date();
    if (sub.status === MoodianSubmissionStatus.FAILED) {
      sub.status = MoodianSubmissionStatus.QUEUED;
    }
    await sub.save();
    return this.attemptSubmit(submissionId);
  }

  async listSubmissions(status?: string) {
    const filter: Record<string, unknown> = { isDeleted: { $ne: true } };
    if (status) filter.status = status;
    return this.submissionModel.find(filter).sort({ createdAt: -1 }).limit(200).lean();
  }

  async listLogs(limit = 100) {
    return this.logModel.find().sort({ createdAt: -1 }).limit(limit).lean();
  }

  async handleWebhook(dto: MoodianWebhookDto) {
    await this.logModel.create({
      kind: MoodianLogKind.WEBHOOK,
      message: 'وب‌هوک سامانه مودیان',
      details: dto as Record<string, unknown>,
    });

    if (!dto.externalUid) return { ok: true, matched: false };

    const sub = await this.submissionModel.findOne({ externalUid: dto.externalUid });
    if (!sub) return { ok: true, matched: false };

    const s = String(dto.status || '').toLowerCase();
    if (s.includes('accept')) sub.status = MoodianSubmissionStatus.ACCEPTED;
    else if (s.includes('reject')) sub.status = MoodianSubmissionStatus.REJECTED;
    else if (s.includes('submit')) sub.status = MoodianSubmissionStatus.SUBMITTED;
    sub.responsePayload = { ...(sub.responsePayload || {}), webhook: dto.payload || dto };
    await sub.save();

    await this.officialModel.updateOne(
      { _id: sub.officialInvoiceId },
      { $set: { moodianStatus: sub.status } },
    );

    return { ok: true, matched: true, submissionId: String(sub._id) };
  }
}
