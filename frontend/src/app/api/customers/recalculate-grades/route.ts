import { getBackendUrl } from '@/lib/backend';

export async function POST() {
  try {
    const res = await fetch(`${getBackendUrl()}/customers/recalculate-grades`, {
      method: 'POST',
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json({ message: data.message || 'خطا' }, { status: res.status });
    }
    return Response.json(data);
  } catch {
    return Response.json({ error: 'خطا' }, { status: 500 });
  }
}
