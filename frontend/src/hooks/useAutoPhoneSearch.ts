'use client';

import { useEffect, useState } from 'react';

/** نرمال‌سازی شماره ایرانی به ارقام */
export function normalizePhone(raw: string) {
  return String(raw || '')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/\D/g, '');
}

/** وقتی شماره به حد کافی رسید، بعد از delay کال‌بک را صدا می‌زند */
export function useAutoPhoneSearch(
  phone: string,
  onSearch: (phone: string) => void | Promise<void>,
  options?: { minLength?: number; delayMs?: number },
) {
  const minLength = options?.minLength ?? 10;
  const delayMs = options?.delayMs ?? 450;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const normalized = normalizePhone(phone);
    if (normalized.length < minLength) {
      setReady(false);
      return;
    }
    const t = setTimeout(() => {
      setReady(true);
      void onSearch(normalized);
    }, delayMs);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone, minLength, delayMs]);

  return ready;
}
