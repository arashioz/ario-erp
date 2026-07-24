import { Injectable, Logger } from '@nestjs/common';
import {
  MoodianApiProvider,
  MoodianSubmitRequest,
  MoodianSubmitResult,
} from './moodian-api.provider';

/**
 * HTTP adapter — endpoint paths come from credentials config, not hardcoded business logic.
 * When credentials/API are not configured, returns a deterministic sandbox stub response
 * so the queue/retry pipeline can be tested end-to-end.
 */
@Injectable()
export class MoodianHttpProvider implements MoodianApiProvider {
  private readonly logger = new Logger(MoodianHttpProvider.name);

  async submit(req: MoodianSubmitRequest): Promise<MoodianSubmitResult> {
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

      const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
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
    } catch (e) {
      return {
        ok: false,
        status: 'failed',
        response: {},
        error: e instanceof Error ? e.message : String(e),
      };
    }
  }

  async inquiry(
    externalUid: string,
    apiBaseUrl: string,
    inquiryPath: string,
    token?: string,
  ): Promise<MoodianSubmitResult> {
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
      const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      const rawStatus = String(body.status || '').toLowerCase();
      let status: MoodianSubmitResult['status'] = 'pending';
      if (rawStatus.includes('accept')) status = 'accepted';
      else if (rawStatus.includes('reject')) status = 'rejected';
      else if (rawStatus.includes('submit')) status = 'submitted';

      return {
        ok: res.ok,
        status,
        externalUid,
        response: body,
        error: res.ok ? undefined : `HTTP ${res.status}`,
      };
    } catch (e) {
      return {
        ok: false,
        status: 'failed',
        externalUid,
        response: {},
        error: e instanceof Error ? e.message : String(e),
      };
    }
  }

  private joinUrl(base: string, path: string) {
    if (!base) return path || '';
    if (!path) return base;
    return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
  }
}
