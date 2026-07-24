import { getBackendUrl } from '@/lib/backend';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const res = await fetch(`${getBackendUrl()}/categories/${id}`, { cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json({ message: data.message || 'یافت نشد' }, { status: res.status });
    }
    return Response.json(data);
  } catch {
    return Response.json({ message: 'خطا در دریافت دسته‌بندی' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/categories/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json(
        { message: data.message || 'خطا در ویرایش دسته‌بندی' },
        { status: res.status },
      );
    }
    return Response.json(data);
  } catch {
    return Response.json({ message: 'خطا در ویرایش دسته‌بندی' }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const res = await fetch(`${getBackendUrl()}/categories/${id}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json(
        { message: data.message || 'خطا در حذف دسته‌بندی' },
        { status: res.status },
      );
    }
    return Response.json(data);
  } catch {
    return Response.json({ message: 'خطا در حذف دسته‌بندی' }, { status: 500 });
  }
}
