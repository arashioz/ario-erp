"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var MoodianHttpProvider_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoodianHttpProvider = void 0;
const common_1 = require("@nestjs/common");
let MoodianHttpProvider = MoodianHttpProvider_1 = class MoodianHttpProvider {
    logger = new common_1.Logger(MoodianHttpProvider_1.name);
    async submit(req) {
        const url = this.joinUrl(req.apiBaseUrl, req.submitPath);
        if (!req.apiBaseUrl || !req.submitPath) {
            this.logger.warn('Moodian API URL not configured — sandbox stub response');
            return {
                ok: true,
                status: 'submitted',
                externalUid: `sandbox-${req.invoiceNumber}-${Date.now()}`,
                taxId: undefined,
                response: {
                    mode: 'sandbox_stub',
                    message: 'API base URL / path not configured. Configure under /moodian/credentials.',
                    echo: req.payload,
                },
            };
        }
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(req.token ? { Authorization: `Bearer ${req.token}` } : {}),
                    ...(req.clientId ? { 'X-Client-Id': req.clientId } : {}),
                },
                body: JSON.stringify({
                    ...req.payload,
                    sandbox: req.sandbox,
                }),
            });
            const body = (await res.json().catch(() => ({})));
            if (!res.ok) {
                return {
                    ok: false,
                    status: 'failed',
                    response: body,
                    error: `HTTP ${res.status}: ${JSON.stringify(body).slice(0, 500)}`,
                };
            }
            return {
                ok: true,
                status: 'submitted',
                externalUid: String(body.uid || body.referenceNumber || body.taxid || ''),
                taxId: body.taxid ? String(body.taxid) : undefined,
                response: body,
            };
        }
        catch (e) {
            return {
                ok: false,
                status: 'failed',
                response: {},
                error: e instanceof Error ? e.message : String(e),
            };
        }
    }
    async inquiry(externalUid, apiBaseUrl, inquiryPath, token) {
        const url = `${this.joinUrl(apiBaseUrl, inquiryPath)}/${encodeURIComponent(externalUid)}`;
        if (!apiBaseUrl || !inquiryPath) {
            return {
                ok: true,
                status: 'pending',
                externalUid,
                response: { mode: 'sandbox_stub' },
            };
        }
        try {
            const res = await fetch(url, {
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });
            const body = (await res.json().catch(() => ({})));
            const rawStatus = String(body.status || '').toLowerCase();
            let status = 'pending';
            if (rawStatus.includes('accept'))
                status = 'accepted';
            else if (rawStatus.includes('reject'))
                status = 'rejected';
            else if (rawStatus.includes('submit'))
                status = 'submitted';
            return {
                ok: res.ok,
                status,
                externalUid,
                response: body,
                error: res.ok ? undefined : `HTTP ${res.status}`,
            };
        }
        catch (e) {
            return {
                ok: false,
                status: 'failed',
                externalUid,
                response: {},
                error: e instanceof Error ? e.message : String(e),
            };
        }
    }
    joinUrl(base, path) {
        if (!base)
            return path || '';
        if (!path)
            return base;
        return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
    }
};
exports.MoodianHttpProvider = MoodianHttpProvider;
exports.MoodianHttpProvider = MoodianHttpProvider = MoodianHttpProvider_1 = __decorate([
    (0, common_1.Injectable)()
], MoodianHttpProvider);
//# sourceMappingURL=moodian-http.provider.js.map