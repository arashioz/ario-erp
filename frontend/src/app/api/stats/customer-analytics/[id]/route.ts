import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';


export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const res = await fetch(`${getBackendUrl()}/stats/customer-analytics/${id}`, { cache: 'no-store' });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      return NextResponse.json({ message: error.message || 'خطا' }, { status: res.status });
    }
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در دریافت آنالیز مشتری' }, { status: 500 });
  }
}
