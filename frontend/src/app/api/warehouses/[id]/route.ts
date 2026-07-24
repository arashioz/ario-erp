import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();
    const { id } = await params;

    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/warehouses/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در ویرایش انبار');
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'خطا در ویرایش انبار' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/warehouses/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در حذف انبار');
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('خطا:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'خطا در حذف انبار' },
      { status: 500 }
    );
  }
}
