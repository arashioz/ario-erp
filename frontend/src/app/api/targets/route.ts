import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();
    const path = request.url.includes('/progress')
      ? `/targets/progress${qs ? `?${qs}` : ''}`
      : `/targets${qs ? `?${qs}` : ''}`;
    // This route is only for /api/targets — progress has its own file
    const res = await fetch(`${getBackendUrl()}/targets${qs ? `?${qs}` : ''}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('fail');
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در دریافت تارگت‌ها' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/targets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      return NextResponse.json({ message: error.message || 'خطا' }, { status: res.status });
    }
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در ذخیره تارگت' }, { status: 500 });
  }
}
