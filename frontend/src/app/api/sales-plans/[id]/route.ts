import { getBackendUrl } from '@/lib/backend';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const res = await fetch(`${getBackendUrl()}/sales-plans/${id}`, { cache: 'no-store' });
    const data = await res.json();
    if (!res.ok) return Response.json(data, { status: res.status });
    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا' }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const res = await fetch(`${getBackendUrl()}/sales-plans/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return Response.json(data, { status: res.status });
    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا در ویرایش' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const res = await fetch(`${getBackendUrl()}/sales-plans/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) return Response.json(data, { status: res.status });
    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'خطا در حذف' }, { status: 500 });
  }
}
