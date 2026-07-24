'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useMarketerAuth } from '@/context/MarketerAuthContext';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ArrowRight, Lock, Phone } from 'lucide-react';
import '../../admin/admin-theme.css';

export default function MarketerLoginPage() {
  const { login } = useMarketerAuth();
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <div className="admin-app min-h-screen flex flex-col relative overflow-hidden" dir="rtl">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 80% -10%, rgba(37,99,235,0.14), transparent 50%), radial-gradient(ellipse 40% 40% at 10% 100%, rgba(15,23,42,0.04), transparent 50%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between px-5 md:px-8 py-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        >
          <ArrowRight size={14} />
          بازگشت به سایت
        </Link>
        <ThemeToggle />
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center px-5 py-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[400px]"
        >
          <div className="text-center mb-8">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-[var(--accent)] text-white flex items-center justify-center font-black text-lg mb-5 shadow-[0_12px_32px_-10px_rgba(37,99,235,0.65)]">
              ب
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">ورود بازاریاب</h1>
            <p className="text-sm text-[var(--muted)] mt-2">پنل فروش میدانی آریو قند</p>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              setError('');
              try {
                await login(phone.trim(), password);
                router.push('/marketer');
              } catch (err) {
                setError(err instanceof Error ? err.message : 'شماره یا رمز عبور نادرست است');
              } finally {
                setLoading(false);
              }
            }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-7 space-y-4 shadow-[var(--shadow-md)]"
          >
            <div>
              <label className="form-label">شماره موبایل</label>
              <div className="relative">
                <Phone size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input !pr-10"
                  dir="ltr"
                  autoComplete="username"
                  placeholder="09xxxxxxxxx"
                />
              </div>
            </div>
            <div>
              <label className="form-label">رمز عبور</label>
              <div className="relative">
                <Lock size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input !pr-10"
                  autoComplete="current-password"
                />
              </div>
            </div>
            {error && (
              <p className="text-sm text-[var(--danger)] bg-[rgba(220,38,38,0.08)] rounded-xl px-3 py-2">
                {error}
              </p>
            )}
            <button type="submit" disabled={loading} className="btn btn-primary w-full h-11 !rounded-xl">
              {loading ? 'در حال ورود…' : 'ورود'}
            </button>
            <p className="text-[11px] text-center text-[var(--muted)] leading-relaxed">
              اگر بازاریاب ندارید، از ادمین بسازید یا با نمونه وارد شوید:
              <br />
              <span dir="ltr" className="font-mono">09121112233</span>
              {' / '}
              <span dir="ltr" className="font-mono">marketer123</span>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
