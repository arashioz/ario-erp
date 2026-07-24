import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from') || '';
    const to = searchParams.get('to') || '';
    const qs = new URLSearchParams();
    if (from) qs.set('from', from);
    if (to) qs.set('to', to);
    const suffix = qs.toString() ? `?${qs}` : '';
    const res = await fetch(`${getBackendUrl()}/stats/tonnage${suffix}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('fail');
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در دریافت فروش تناژی' }, { status: 500 });
  }
}
