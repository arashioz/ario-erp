/** URL نمایش تصویر محصول (هم‌مبدأ از طریق rewrite /uploads) */
export function mediaUrl(path?: string | null) {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:')) {
    return path;
  }
  return path.startsWith('/') ? path : `/${path}`;
}

export function formatMoney(n: number) {
  return new Intl.NumberFormat('fa-IR').format(n || 0);
}
