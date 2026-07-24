"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoodianModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const moodian_credentials_schema_1 = require("./schemas/moodian-credentials.schema");
const moodian_submission_schema_1 = require("./schemas/moodian-submission.schema");
const moodian_log_schema_1 = require("./schemas/moodian-log.schema");
const official_invoice_schema_1 = require("../official-invoices/official-invoice.schema");
const moodian_service_1 = require("./moodian.service");
const moodian_controller_1 = require("./moodian.controller");
const moodian_http_provider_1 = require("./providers/moodian-http.provider");
const moodian_api_provider_1 = require("./providers/moodian-api.provider");
const audit_module_1 = require("../audit/audit.module");
let MoodianModule = class MoodianModule {
};
exports.MoodianModule = MoodianModule;
exports.MoodianModule = MoodianModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: moodian_credentials_schema_1.MoodianCredentials.name, schema: moodian_credentials_schema_1.MoodianCredentialsSchema },
                { name: moodian_submission_schema_1.MoodianSubmission.name, schema: moodian_submission_schema_1.MoodianSubmissionSchema },
                { name: moodian_log_schema_1.MoodianLog.name, schema: moodian_log_schema_1.MoodianLogSchema },
                { name: official_invoice_schema_1.OfficialInvoice.name, schema: official_invoice_schema_1.OfficialInvoiceSchema },
            ]),
            audit_module_1.AuditModule,
        ],
        controllers: [moodian_controller_1.MoodianController],
        providers: [
            moodian_service_1.MoodianService,
            moodian_http_provider_1.MoodianHttpProvider,
            { provide: moodian_api_provider_1.MOODIAN_API_PROVIDER, useExisting: moodian_http_provider_1.MoodianHttpProvider },
        ],
        exports: [moodian_service_1.MoodianService],
    })
], MoodianModule);
//# sourceMappingURL=moodian.module.js.map