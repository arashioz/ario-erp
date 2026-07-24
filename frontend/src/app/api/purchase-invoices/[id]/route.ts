import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/purchase-invoices/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { message: data.message || 'خطا در ویرایش فاکتور خرید' },
        { status: res.status },
      );
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'خطا در ویرایش فاکتور خرید' },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const res = await fetch(`${getBackendUrl()}/purchase-invoices/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { message: data.message || 'خطا در حذف فاکتور خرید' },
        { status: res.status },
      );
    }
    return NextResponse.json(data.success ? data : { success: true, ...data });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'خطا در حذف فاکتور خرید' },
      { status: 500 },
    );
  }
}
