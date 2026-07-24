import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/checks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      return NextResponse.json({ message: error.message || 'خطا' }, { status: res.status });
    }
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در ویرایش چک' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const res = await fetch(`${getBackendUrl()}/checks/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('fail');
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ message: 'خطا در حذف چک' }, { status: 500 });
  }
}
