'use client';

import { useState } from 'react';
import MarketingShell from '@/components/layout/MarketingShell';
import { Button } from '@/components/ui/Button';
import { Container, Section, Eyebrow, Heading, Subcopy } from '@/components/ui/Section';

export default function WholesalePage() {
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    company: '',
    contact: '',
    phone: '',
    city: '',
    type: '',
    volume: '',
    notes: '',
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.phone.trim()) {
      setError('شماره موبایل الزامی است');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/customers/register-wholesale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: form.phone.trim(),
          company: form.company || form.contact || undefined,
          name: form.contact || form.company || undefined,
          city: form.city || undefined,
          notes: [form.type, form.volume, form.notes].filter(Boolean).join(' | ') || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'خطا در ثبت‌نام');
        return;
      }
      setDone(true);
    } catch {
      setError('خطا در ارتباط با سرور');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MarketingShell>
      <Section className="!pt-12">
        <Container>
          <div className="max-w-2xl mx-auto">
            <Eyebrow>Wholesale</Eyebrow>
            <Heading>ثبت‌نام عمده‌فروشی</Heading>
            <Subcopy className="mt-3 mb-10">
              با شماره موبایل ثبت‌نام کنید تا به‌عنوان مشتری عمده در سیستم ذخیره شوید.
            </Subcopy>

            {done ? (
              <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
                <p className="text-xl font-semibold mb-2">ثبت‌نام انجام شد</p>
                <p className="text-sm text-[var(--muted)] mb-6">
                  حساب عمده شما با شماره {form.phone} ساخته شد. می‌توانید از صفحه اصلی سفارش دهید.
                </p>
                <Button href="/#buy" variant="accent">
                  رفتن به خرید
                </Button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="نام شرکت / فروشگاه"
                    value={form.company}
                    onChange={(v) => setForm({ ...form, company: v })}
                  />
                  <Field
                    label="نام مسئول"
                    value={form.contact}
                    onChange={(v) => setForm({ ...form, contact: v })}
                  />
                  <Field
                    label="شماره موبایل *"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    required
                    dir="ltr"
                  />
                  <Field
                    label="شهر"
                    value={form.city}
                    onChange={(v) => setForm({ ...form, city: v })}
                  />
                </div>
                <Field
                  label="نوع فعالیت"
                  value={form.type}
                  onChange={(v) => setForm({ ...form, type: v })}
                  placeholder="پخش / هتل / قنادی / سوپرمارکت"
                />
                <div>
                  <label className="block text-sm font-medium mb-1.5">حجم تقریبی ماهانه</label>
                  <select
                    value={form.volume}
                    onChange={(e) => setForm({ ...form, volume: e.target.value })}
                    className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
                  >
                    <option value="">انتخاب کنید</option>
                    <option>کمتر از ۱ تن</option>
                    <option>۱ تا ۵ تن</option>
                    <option>۵ تا ۲۰ تن</option>
                    <option>بیش از ۲۰ تن</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">توضیحات</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button type="submit" variant="accent" className="w-full" size="lg" disabled={submitting}>
                  {submitting ? 'در حال ثبت…' : 'ارسال درخواست عمده'}
                </Button>
              </form>
            )}
          </div>
        </Container>
      </Section>
    </MarketingShell>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  placeholder,
  dir,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
  dir?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        dir={dir}
        className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
      />
    </div>
  );
}
