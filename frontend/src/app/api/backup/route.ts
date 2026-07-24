import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(`${getBackendUrl()}/backup/export`, { cache: 'no-store' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json(err, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : 'خطا در خروجی بک‌آپ' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/backup/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : 'خطا در ایمپورت' },
      { status: 500 },
    );
  }
}
