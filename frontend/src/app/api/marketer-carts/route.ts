import { getBackendUrl } from '@/lib/backend';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const qs = new URLSearchParams();
    const marketerId = searchParams.get('marketerId');
    const customerPhone = searchParams.get('customerPhone');
    const status = searchParams.get('status');
    if (marketerId) qs.set('marketerId', marketerId);
    if (customerPhone) qs.set('customerPhone', customerPhone);
    if (status) qs.set('status', status);

    const res = await fetch(`${getBackendUrl()}/marketer-carts?${qs}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('خطا');
    return Response.json(await res.json());
  } catch {
    return Response.json({ error: 'خطا در دریافت سبدهای بازاریاب' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/marketer-carts/upsert`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return Response.json(
        { message: (data as { message?: string })?.message || 'خطا در ذخیره سبد' },
        { status: res.status },
      );
    }
    return Response.json(data);
  } catch {
    return Response.json({ error: 'خطا در ذخیره سبد' }, { status: 500 });
  }
}
