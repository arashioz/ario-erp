const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'خطا در ارتباط با سرور' }));
    throw new Error(error.message || 'خطا در ارتباط با سرور');
  }
  return response.json();
}

export const api = {
  get: async (path: string) => {
    const res = await fetch(`${API_URL}${path}`);
    return handleResponse(res);
  },
  post: async (path: string, data: unknown) => {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  patch: async (path: string, data: unknown) => {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  delete: async (path: string) => {
    const res = await fetch(`${API_URL}${path}`, { method: 'DELETE' });
    return handleResponse(res);
  },
};
