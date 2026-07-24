import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

/** Generic JSON/binary proxy to Nest backend */
export async function proxyToBackend(
  request: Request,
  backendPath: string,
  options?: { binary?: boolean },
) {
  const url = new URL(request.url);
  const target = `${getBackendUrl()}${backendPath}${url.search}`;

  const headers: Record<string, string> = {};
  const contentType = request.headers.get('content-type');
  if (contentType) headers['Content-Type'] = contentType;
  else if (request.method !== 'GET' && request.method !== 'HEAD') {
    headers['Content-Type'] = 'application/json';
  }

  const init: RequestInit = {
    method: request.method,
    headers,
    cache: 'no-store',
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.arrayBuffer();
  }

  try {
    const res = await fetch(target, init);
    if (options?.binary || res.headers.get('content-type')?.includes('application/pdf')) {
      const buf = await res.arrayBuffer();
      return new NextResponse(buf, {
        status: res.status,
        headers: {
          'Content-Type': res.headers.get('content-type') || 'application/pdf',
          'Content-Disposition':
            res.headers.get('content-disposition') || 'attachment; filename="invoice.pdf"',
        },
      });
    }
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : 'خطا در ارتباط با سرور' },
      { status: 500 },
    );
  }
}
