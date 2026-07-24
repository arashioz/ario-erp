import { getBackendUrl } from '@/lib/backend';
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/products?search=${search}&category=${category}`);
    
    if (!res.ok) throw new Error('خطا در دریافت محصولات');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت محصولات' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!res.ok) throw new Error('خطا در ایجاد محصول');
    
    const data = await res.json();
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در ایجاد محصول' }, { status: 500 });
  }
}
