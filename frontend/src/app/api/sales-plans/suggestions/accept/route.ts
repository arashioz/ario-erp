import { getBackendUrl } from '@/lib/backend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/sales-plans/suggestions/accept`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return Response.json(data, { status: res.status });
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا در پذیرش پیشنهاد' }, { status: 500 });
  }
}
