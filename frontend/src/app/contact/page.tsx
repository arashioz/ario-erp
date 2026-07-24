'use client';

import { useState } from 'react';
import MarketingShell from '@/components/layout/MarketingShell';
import { Button } from '@/components/ui/Button';
import { Container, Section, Eyebrow, Heading, Subcopy } from '@/components/ui/Section';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <MarketingShell>
      <Section className="!pt-12">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <Heading>با تیم فروش در ارتباط باشید</Heading>
              <Subcopy className="mt-4 mb-8">
                برای سفارش عمده، قرارداد پخش یا سوالات محصول پیام بگذارید. پاسخ در ساعات کاری.
              </Subcopy>
              <div className="space-y-4 text-sm">
                <p>
                  <span className="text-[var(--muted)]">تلفن: </span>
                  ۰۲۱-۹۱۰۰۰۰۰۰
                </p>
                <p>
                  <span className="text-[var(--muted)]">ایمیل: </span>
                  wholesale@arioqand.ir
                </p>
                <p>
                  <span className="text-[var(--muted)]">آدرس: </span>
                  تهران، ایران
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 space-y-4"
            >
              {sent ? (
                <div className="py-12 text-center">
                  <p className="text-lg font-semibold mb-2">پیام شما ثبت شد</p>
                  <p className="text-sm text-[var(--muted)]">این یک دمو است — پیامی ارسال نشد.</p>
                </div>
              ) : (
                <>
                  <Field label="نام" name="name" required />
                  <Field label="شماره تماس" name="phone" required />
                  <Field label="ایمیل" name="email" type="email" />
                  <div>
                    <label className="block text-sm font-medium mb-1.5">پیام</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
                    />
                  </div>
                  <Button type="submit" variant="accent" className="w-full">
                    ارسال پیام
                  </Button>
                </>
              )}
            </form>
          </div>
        </Container>
      </Section>
    </MarketingShell>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
      />
    </div>
  );
}
