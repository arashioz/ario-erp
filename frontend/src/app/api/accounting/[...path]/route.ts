import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

type Ctx = { params: Promise<{ path: string[] }> };

async function proxy(request: Request, ctx: Ctx) {
  const { path } = await ctx.params;
  const segments = path?.join('/') || '';
  const url = new URL(request.url);
  const target = `${getBackendUrl()}/accounting/${segments}${url.search}`;

  const init: RequestInit = {
    method: request.method,
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.text();
  }

  try {
    const res = await fetch(target, init);
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : 'خطا در ارتباط با حسابداری' },
      { status: 500 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;
