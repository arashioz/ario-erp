import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';


export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();
    const res = await fetch(`${getBackendUrl()}/stock-movements${qs ? `?${qs}` : ''}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('fail');
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در دریافت گردش انبار' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/stock-movements`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      return NextResponse.json({ message: error.message || 'خطا در ثبت گردش' }, { status: res.status });
    }
    return NextResponse.json(await res.json(), { status: 201 });
  } catch {
    return NextResponse.json({ message: 'خطا در ثبت گردش انبار' }, { status: 500 });
  }
}
