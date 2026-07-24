import { getBackendUrl } from '@/lib/backend';
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const saleType = searchParams.get('saleType') || '';
    const marketer = searchParams.get('marketer') || '';
    
    const qs = new URLSearchParams();
    if (search) qs.set('search', search);
    if (saleType) qs.set('saleType', saleType);
    if (marketer) qs.set('marketer', marketer);
    const res = await fetch(`${getBackendUrl()}/sale-invoices?${qs}`, { cache: 'no-store' });
    
    if (!res.ok) throw new Error('خطا در دریافت فاکتورهای فروش');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت فاکتورهای فروش' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/sale-invoices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در ایجاد فاکتور فروش');
    }
    
    const data = await res.json();
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در ایجاد فاکتور فروش' }, { status: 500 });
  }
}
