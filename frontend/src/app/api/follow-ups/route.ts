import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const days = searchParams.get('days') || '30';
    const res = await fetch(`${getBackendUrl()}/follow-ups?days=${days}`, { cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json({ message: data.message || 'خطا' }, { status: res.status });
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ message: 'خطا در دریافت یادآورها' }, { status: 500 });
  }
}
