import { getBackendUrl } from '@/lib/backend';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const customerId = searchParams.get('customerId') || '';
    const qs = customerId ? `?customerId=${customerId}` : '';
    const res = await fetch(`${getBackendUrl()}/sales-plans/suggestions${qs}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('خطا');
    return Response.json(await res.json());
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا در دریافت پیشنهادها' }, { status: 500 });
  }
}
