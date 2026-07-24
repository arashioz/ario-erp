import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const res = await fetch(`${getBackendUrl()}/marketers/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { message: data.message || data.error || 'خطا در ورود' },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : 'سرور بک‌اند در دسترس نیست',
      },
      { status: 500 },
    );
  }
}
