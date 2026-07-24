/** URL بک‌اند برای Route Handlers (داخل Docker: backend:3002) */
export function getBackendUrl() {
  return (
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:3002'
  );
}
