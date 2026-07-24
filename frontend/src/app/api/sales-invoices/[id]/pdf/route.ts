import { getBackendUrl } from '@/lib/backend';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const res = await fetch(`${getBackendUrl()}/sale-invoices/${id}/pdf`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return Response.json(
        { message: err.message || 'خطا در ساخت PDF' },
        { status: res.status },
      );
    }
    const buf = await res.arrayBuffer();
    return new Response(buf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="invoice-${id}.pdf"`,
      },
    });
  } catch {
    return Response.json({ message: 'خطا در ساخت PDF' }, { status: 500 });
  }
}
