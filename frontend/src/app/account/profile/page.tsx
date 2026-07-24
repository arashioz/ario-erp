'use client';

import { Button } from '@/components/ui/Button';

export default function AccountProfilePage() {
  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">پروفایل</h1>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
      >
        <Field label="نام شرکت" defaultValue="هایپرمی تهران" />
        <Field label="مسئول خرید" defaultValue="علی محمدی" />
        <Field label="موبایل" defaultValue="09121234567" />
        <Field label="شهر" defaultValue="تهران" />
        <Field label="آدرس" defaultValue="خیابان ولیعصر، پلاک ۱۲۰۰" />
        <Button type="submit" variant="accent">
          ذخیره تغییرات
        </Button>
      </form>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        defaultValue={defaultValue}
        className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
      />
    </div>
  );
}
