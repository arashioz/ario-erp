import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(`${getBackendUrl()}/db-explorer/collections`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { message: data.message || 'خطا در دریافت کالکشن‌ها' },
        { status: res.status },
      );
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'خطا در دریافت کالکشن‌ها' },
      { status: 500 },
    );
  }
}
