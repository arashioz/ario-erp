"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoodianService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const moodian_credentials_schema_1 = require("./schemas/moodian-credentials.schema");
const moodian_submission_schema_1 = require("./schemas/moodian-submission.schema");
const moodian_log_schema_1 = require("./schemas/moodian-log.schema");
const official_invoice_schema_1 = require("../official-invoices/official-invoice.schema");
const crypto_util_1 = require("./providers/crypto.util");
const moodian_api_provider_1 = require("./providers/moodian-api.provider");
const audit_service_1 = require("../audit/audit.service");
let MoodianService = class MoodianService {
    credModel;
    submissionModel;
    logModel;
    officialModel;
    api;
    auditService;
    constructor(credModel, submissionModel, logModel, officialModel, api, auditService) {
        this.credModel = credModel;
        this.submissionModel = submissionModel;
        this.logModel = logModel;
        this.officialModel = officialModel;
        this.api = api;
        this.auditService = auditService;
    }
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
    async getCredDoc() {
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
            updatedAt: doc.updatedAt,
        };
    }
    async updateCredentials(dto) {
        const doc = await this.getCredDoc();
        if (dto.clientId !== undefined)
            doc.clientIdEncrypted = (0, crypto_util_1.encryptSecret)(dto.clientId);
        if (dto.clientSecret !== undefined)
            doc.clientSecretEncrypted = (0, crypto_util_1.encryptSecret)(dto.clientSecret);
        if (dto.apiToken !== undefined)
            doc.apiTokenEncrypted = (0, crypto_util_1.encryptSecret)(dto.apiToken);
        if (dto.certificatePem !== undefined)
            doc.certificatePemEncrypted = (0, crypto_util_1.encryptSecret)(dto.certificatePem);
        if (dto.privateKey !== undefined)
            doc.privateKeyEncrypted = (0, crypto_util_1.encryptSecret)(dto.privateKey);
        if (dto.apiBaseUrl !== undefined)
            doc.apiBaseUrl = dto.apiBaseUrl;
        if (dto.submitPath !== undefined)
            doc.submitPath = dto.submitPath;
        if (dto.inquiryPath !== undefined)
            doc.inquiryPath = dto.inquiryPath;
        if (dto.sandbox !== undefined)
            doc.sandbox = dto.sandbox;
        if (dto.enabled !== undefined)
            doc.enabled = dto.enabled;
        if (dto.notes !== undefined)
            doc.notes = dto.notes;
        await doc.save();
        await this.logModel.create({
            kind: moodian_log_schema_1.MoodianLogKind.CONFIG,
            message: 'به‌روزرسانی تنظیمات/اعتبارنامه سامانه مودیان',
        });
        await this.auditService.log({
            action: 'moodian.credentials_update',
            entityType: 'MoodianCredentials',
            entityId: String(doc._id),
        });
        return this.getCredentialsPublic();
    }
    async enqueue(officialInvoiceId) {
        const invoice = await this.officialModel.findOne({
            _id: officialInvoiceId,
            isDeleted: { $ne: true },
        });
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور رسمی یافت نشد');
        const existing = await this.submissionModel.findOne({
            officialInvoiceId: invoice._id,
            isDeleted: { $ne: true },
            status: {
                $in: [
                    moodian_submission_schema_1.MoodianSubmissionStatus.QUEUED,
                    moodian_submission_schema_1.MoodianSubmissionStatus.PENDING,
                    moodian_submission_schema_1.MoodianSubmissionStatus.SUBMITTED,
                    moodian_submission_schema_1.MoodianSubmissionStatus.ACCEPTED,
                ],
            },
        });
        if (existing)
            return existing;
        const payload = this.buildPayload(invoice);
        const sub = await this.submissionModel.create({
            officialInvoiceId: invoice._id,
            invoiceNumber: invoice.invoiceNumber,
            status: moodian_submission_schema_1.MoodianSubmissionStatus.QUEUED,
            requestPayload: payload,
            nextRetryAt: new Date(),
        });
        invoice.moodianSubmissionId = sub._id;
        invoice.moodianStatus = moodian_submission_schema_1.MoodianSubmissionStatus.QUEUED;
        await invoice.save();
        await this.logModel.create({
            kind: moodian_log_schema_1.MoodianLogKind.TRANSMISSION,
            submissionId: sub._id,
            message: `صف ارسال: ${invoice.invoiceNumber}`,
        });
        return sub;
    }
    buildPayload(invoice) {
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
            status: { $in: [moodian_submission_schema_1.MoodianSubmissionStatus.QUEUED, moodian_submission_schema_1.MoodianSubmissionStatus.FAILED, moodian_submission_schema_1.MoodianSubmissionStatus.PENDING] },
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
    async attemptSubmit(submissionId) {
        const sub = await this.submissionModel.findById(submissionId);
        if (!sub || sub.isDeleted)
            throw new common_1.NotFoundException('ارسال یافت نشد');
        if (sub.attempts >= sub.maxAttempts) {
            sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.FAILED;
            sub.lastError = 'حداکثر تلاش‌ها تمام شد';
            await sub.save();
            return sub;
        }
        const cred = await this.getCredDoc();
        if (!cred.enabled && !cred.sandbox) {
            throw new common_1.BadRequestException('سامانه مودیان غیرفعال است');
        }
        sub.attempts += 1;
        sub.lastAttemptAt = new Date();
        sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.PENDING;
        await sub.save();
        const result = await this.api.submit({
            invoiceNumber: sub.invoiceNumber || '',
            payload: sub.requestPayload || {},
            apiBaseUrl: cred.apiBaseUrl,
            submitPath: cred.submitPath,
            token: (0, crypto_util_1.decryptSecret)(cred.apiTokenEncrypted || ''),
            clientId: (0, crypto_util_1.decryptSecret)(cred.clientIdEncrypted || ''),
            clientSecret: (0, crypto_util_1.decryptSecret)(cred.clientSecretEncrypted || ''),
            sandbox: cred.sandbox,
        });
        sub.responsePayload = result.response;
        sub.lastError = result.error;
        if (result.ok) {
            sub.status =
                result.status === 'accepted'
                    ? moodian_submission_schema_1.MoodianSubmissionStatus.ACCEPTED
                    : result.status === 'rejected'
                        ? moodian_submission_schema_1.MoodianSubmissionStatus.REJECTED
                        : moodian_submission_schema_1.MoodianSubmissionStatus.SUBMITTED;
            sub.externalUid = result.externalUid;
            sub.taxId = result.taxId;
            sub.nextRetryAt = undefined;
        }
        else {
            sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.FAILED;
            const backoffMin = Math.min(60, Math.pow(2, sub.attempts));
            sub.nextRetryAt = new Date(Date.now() + backoffMin * 60_000);
            await this.logModel.create({
                kind: moodian_log_schema_1.MoodianLogKind.ERROR,
                submissionId: sub._id,
                message: result.error || 'خطای ارسال',
                details: result.response,
            });
            await this.logModel.create({
                kind: moodian_log_schema_1.MoodianLogKind.RETRY,
                submissionId: sub._id,
                message: `زمان تلاش بعدی: ${sub.nextRetryAt.toISOString()}`,
            });
        }
        await sub.save();
        await this.officialModel.updateOne({ _id: sub.officialInvoiceId }, { $set: { moodianStatus: sub.status, moodianSubmissionId: sub._id } });
        await this.logModel.create({
            kind: moodian_log_schema_1.MoodianLogKind.TRANSMISSION,
            submissionId: sub._id,
            message: `نتیجه ارسال: ${sub.status}`,
            details: { externalUid: sub.externalUid, error: sub.lastError },
        });
        return sub;
    }
    async retry(submissionId) {
        const sub = await this.submissionModel.findById(submissionId);
        if (!sub)
            throw new common_1.NotFoundException('ارسال یافت نشد');
        sub.nextRetryAt = new Date();
        if (sub.status === moodian_submission_schema_1.MoodianSubmissionStatus.FAILED) {
            sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.QUEUED;
        }
        await sub.save();
        return this.attemptSubmit(submissionId);
    }
    async listSubmissions(status) {
        const filter = { isDeleted: { $ne: true } };
        if (status)
            filter.status = status;
        return this.submissionModel.find(filter).sort({ createdAt: -1 }).limit(200).lean();
    }
    async listLogs(limit = 100) {
        return this.logModel.find().sort({ createdAt: -1 }).limit(limit).lean();
    }
    async handleWebhook(dto) {
        await this.logModel.create({
            kind: moodian_log_schema_1.MoodianLogKind.WEBHOOK,
            message: 'وب‌هوک سامانه مودیان',
            details: dto,
        });
        if (!dto.externalUid)
            return { ok: true, matched: false };
        const sub = await this.submissionModel.findOne({ externalUid: dto.externalUid });
        if (!sub)
            return { ok: true, matched: false };
        const s = String(dto.status || '').toLowerCase();
        if (s.includes('accept'))
            sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.ACCEPTED;
        else if (s.includes('reject'))
            sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.REJECTED;
        else if (s.includes('submit'))
            sub.status = moodian_submission_schema_1.MoodianSubmissionStatus.SUBMITTED;
        sub.responsePayload = { ...(sub.responsePayload || {}), webhook: dto.payload || dto };
        await sub.save();
        await this.officialModel.updateOne({ _id: sub.officialInvoiceId }, { $set: { moodianStatus: sub.status } });
        return { ok: true, matched: true, submissionId: String(sub._id) };
    }
};
exports.MoodianService = MoodianService;
exports.MoodianService = MoodianService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(moodian_credentials_schema_1.MoodianCredentials.name)),
    __param(1, (0, mongoose_1.InjectModel)(moodian_submission_schema_1.MoodianSubmission.name)),
    __param(2, (0, mongoose_1.InjectModel)(moodian_log_schema_1.MoodianLog.name)),
    __param(3, (0, mongoose_1.InjectModel)(official_invoice_schema_1.OfficialInvoice.name)),
    __param(4, (0, common_1.Inject)(moodian_api_provider_1.MOODIAN_API_PROVIDER)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model, Object, audit_service_1.AuditService])
], MoodianService);
//# sourceMappingURL=moodian.service.js.map