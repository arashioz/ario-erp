import { getBackendUrl } from '@/lib/backend';
export async function GET(request: Request) {
  try {
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/stats/dashboard`);
    
    if (!res.ok) throw new Error('خطا در دریافت آمار');
    
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ error: 'خطا در دریافت آمار' }, { status: 500 });
  }
}
