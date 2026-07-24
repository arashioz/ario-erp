import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ phone: string }> },
) {
  try {
    const { phone } = await params;
    const res = await fetch(`${getBackendUrl()}/customers/by-phone/${encodeURIComponent(phone)}`, {
      cache: 'no-store',
    });
    if (res.status === 404) return NextResponse.json(null);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json({ message: err.message || 'خطا' }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ message: 'خطا در جستجوی مشتری' }, { status: 500 });
  }
}
