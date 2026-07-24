import { getBackendUrl } from '@/lib/backend';
export async function GET() {
  try {
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/warehouses`);
    
    if (!res.ok) throw new Error('خطا در دریافت انبارها');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت انبارها' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/warehouses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!res.ok) throw new Error('خطا در ایجاد انبار');
    
    const data = await res.json();
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در ایجاد انبار' }, { status: 500 });
  }
}
