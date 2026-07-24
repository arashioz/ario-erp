import { getBackendUrl } from '@/lib/backend';

export async function GET() {
  try {
    const res = await fetch(`${getBackendUrl()}/app-settings`, { cache: 'no-store' });
    if (!res.ok) throw new Error('خطا');
    return Response.json(await res.json());
  } catch {
    return Response.json({ error: 'خطا در دریافت تنظیمات' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/app-settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json(
        { message: data.message || 'خطا در ذخیره تنظیمات' },
        { status: res.status },
      );
    }
    return Response.json(data);
  } catch {
    return Response.json({ error: 'خطا در ذخیره تنظیمات' }, { status: 500 });
  }
}
