import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const view = searchParams.get('view');
    const url =
      view === 'dashboard'
        ? `${getBackendUrl()}/reminders/dashboard?days=${searchParams.get('days') || '7'}`
        : `${getBackendUrl()}/reminders?${searchParams.toString()}`;

    const res = await fetch(url, { cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : 'خطا' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/reminders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : 'خطا' },
      { status: 500 },
    );
  }
}
