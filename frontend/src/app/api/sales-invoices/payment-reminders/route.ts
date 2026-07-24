import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();
    const res = await fetch(
      `${getBackendUrl()}/sale-invoices/payment-reminders${qs ? `?${qs}` : ''}`,
      { cache: 'no-store' },
    );
    if (!res.ok) throw new Error('fail');
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در یادآور پرداخت فاکتور' }, { status: 500 });
  }
}
