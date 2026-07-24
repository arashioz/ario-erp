import { getBackendUrl } from '@/lib/backend';
export async function GET(request: Request, { params }: { params: Promise<{ phone: string }> }) {
  try {
    const backendUrl = getBackendUrl();
    const { phone } = await params;
    const res = await fetch(`${getBackendUrl()}/stats/customer/${encodeURIComponent(phone)}`);
    
    if (!res.ok) throw new Error('خطا در دریافت اطلاعات مشتری');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت اطلاعات مشتری' }, { status: 500 });
  }
}
