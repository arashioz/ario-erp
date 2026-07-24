import { proxyToBackend } from '@/lib/api-proxy';

type Ctx = { params: Promise<{ path?: string[] }> };

async function proxy(request: Request, ctx: Ctx) {
  const { path } = await ctx.params;
  const segments = path?.length ? `/${path.join('/')}` : '';
  const binary = path?.includes('pdf');
  return proxyToBackend(request, `/official-invoices${segments}`, { binary });
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
