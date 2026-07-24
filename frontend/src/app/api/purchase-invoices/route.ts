import { getBackendUrl } from '@/lib/backend';
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/purchase-invoices?search=${search}`);
    
    if (!res.ok) throw new Error('خطا در دریافت فاکتورهای خرید');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت فاکتورهای خرید' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/purchase-invoices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      const raw = error.message;
      const message = Array.isArray(raw)
        ? raw.join(', ')
        : raw || 'خطا در ایجاد فاکتور خرید';
      return Response.json({ error: message, message }, { status: res.status });
    }
    
    const data = await res.json();
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در ایجاد فاکتور خرید' }, { status: 500 });
  }
}
