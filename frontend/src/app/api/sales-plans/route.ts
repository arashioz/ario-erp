import { getBackendUrl } from '@/lib/backend';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const active = searchParams.get('active') || '';
    const qs = active ? `?active=${active}` : '';
    const res = await fetch(`${getBackendUrl()}/sales-plans${qs}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('خطا');
    return Response.json(await res.json());
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا در دریافت پلن‌های فروش' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/sales-plans`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return Response.json(data, { status: res.status });
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا در ایجاد پلن فروش' }, { status: 500 });
  }
}
