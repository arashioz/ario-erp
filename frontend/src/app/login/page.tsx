'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function CustomerLoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="absolute top-5 left-5 right-5 flex justify-between">
        <Link href="/" className="text-sm text-[var(--muted)] hover:text-[var(--fg)]">
          ← بازگشت
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex-1 flex items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-[var(--fg)] text-[var(--bg)] flex items-center justify-center font-black mb-4">
              آ
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">ورود مشتری</h1>
            <p className="text-sm text-[var(--muted)] mt-2">نسخه دمو — هر ایمیل و رمز عبور کار می‌کند</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setError('');
              localStorage.setItem('ario-customer', '1');
              setTimeout(() => router.push('/account'), 400);
            }}
            className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 space-y-4"
          >
            <div>
              <label className="block text-sm font-medium mb-1.5">ایمیل یا موبایل</label>
              <input
                required
                defaultValue="demo@arioqand.ir"
                className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">رمز عبور</label>
              <input
                type="password"
                required
                defaultValue="demo123"
                className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button type="submit" variant="accent" className="w-full" disabled={loading}>
              {loading ? 'در حال ورود…' : 'ورود به پنل'}
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--muted)] mt-6">
            حساب ندارید؟{' '}
            <Link href="/wholesale" className="text-[var(--accent)] font-medium">
              ثبت‌نام عمده
            </Link>
          </p>
          <p className="text-center text-xs text-[var(--muted)] mt-3">
            <Link href="/admin/login">ورود مدیریت</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
