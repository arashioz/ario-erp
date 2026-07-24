import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const res = await fetch(`${getBackendUrl()}/orders/${id}/convert-to-invoice`, {
      method: 'POST',
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      return NextResponse.json(
        { message: error.message || 'خطا در تبدیل به فاکتور' },
        { status: res.status },
      );
    }
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در تبدیل به فاکتور' }, { status: 500 });
  }
}
