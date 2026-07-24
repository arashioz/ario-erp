'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ArrowRight, Lock, User } from 'lucide-react';
import '../admin-theme.css';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <div className="admin-app min-h-screen flex flex-col relative overflow-hidden">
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
              آ
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">ورود به کنسول</h1>
            <p className="text-sm text-[var(--muted)] mt-2">مدیریت فروش عمده آریو قند</p>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              setError('');
              const ok = await login(username, password);
              setLoading(false);
              if (ok) router.push('/admin');
              else setError('نام کاربری یا رمز عبور نادرست است');
            }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-7 space-y-4 shadow-[var(--shadow-md)]"
          >
            <div>
              <label className="form-label">نام کاربری</label>
              <div className="relative">
                <User size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-input !pr-10"
                  autoComplete="username"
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
              <p className="text-sm text-[var(--danger)] bg-[rgba(220,38,38,0.08)] rounded-xl px-3 py-2">{error}</p>
            )}
            <button type="submit" disabled={loading} className="btn btn-primary w-full h-11 !rounded-xl">
              {loading ? 'در حال ورود…' : 'ورود'}
            </button>
          </form>

          <p className="text-center text-[11px] text-[var(--muted)] mt-6">محیط امن · دسترسی مدیریت</p>
        </motion.div>
      </div>
    </div>
  );
}
