import { getBackendUrl } from '@/lib/backend';
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/customers?search=${search}`);
    
    if (!res.ok) throw new Error('خطا در دریافت مشتریان');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت مشتریان' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!res.ok) throw new Error('خطا در ایجاد مشتری');
    
    const data = await res.json();
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در ایجاد مشتری' }, { status: 500 });
  }
}
