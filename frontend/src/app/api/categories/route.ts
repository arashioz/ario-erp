import { getBackendUrl } from '@/lib/backend';

export async function GET() {
  try {
    const res = await fetch(`${getBackendUrl()}/categories`, { cache: 'no-store' });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return Response.json(
        { message: err.message || 'خطا در دریافت دسته‌بندی‌ها' },
        { status: res.status },
      );
    }
    return Response.json(await res.json());
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ message: 'خطا در دریافت دسته‌بندی‌ها' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json(
        { message: data.message || 'خطا در ایجاد دسته‌بندی' },
        { status: res.status },
      );
    }
    return Response.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return Response.json({ message: 'خطا در ایجاد دسته‌بندی' }, { status: 500 });
  }
}
