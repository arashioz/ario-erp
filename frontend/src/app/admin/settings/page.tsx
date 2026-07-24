'use client';

import { useEffect, useRef, useState } from 'react';
import { locales, defaultLocale } from '@/lib/i18n/config';
import { currencies, markets, defaultCurrency, defaultCountry } from '@/lib/currency/config';
import { platformModules } from '@/lib/modules/registry';

interface AppSettings {
  deletePassword?: string;
  editPurchasePassword?: string;
  autoGradeEnabled?: boolean;
  goldenMinInvoiceCount?: number;
  goldenMinTotalAmount?: number;
  goldenMinPaidInvoices?: number;
  defaultWholesalePercentage?: number;
  defaultRetailPercentage?: number;
  defaultSupermarketPercentage?: number;
}

export default function AdminSettingsPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'replace' | 'merge'>('replace');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [appSettings, setAppSettings] = useState<AppSettings>({});
  const [settingsForm, setSettingsForm] = useState({
    deletePassword: '',
    editPurchasePassword: '',
    currentDeletePassword: '',
    autoGradeEnabled: true,
    goldenMinInvoiceCount: '5',
    goldenMinTotalAmount: '50000000',
    goldenMinPaidInvoices: '3',
    defaultWholesalePercentage: '10',
    defaultRetailPercentage: '20',
    defaultSupermarketPercentage: '15',
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [recalculating, setRecalculating] = useState(false);

  useEffect(() => {
    fetch('/api/app-settings')
      .then((r) => r.json())
      .then((data) => {
        if (data && !data.error) {
          setAppSettings(data);
          setSettingsForm((f) => ({
            ...f,
            autoGradeEnabled: data.autoGradeEnabled !== false,
            goldenMinInvoiceCount: String(data.goldenMinInvoiceCount ?? 5),
            goldenMinTotalAmount: String(data.goldenMinTotalAmount ?? 50_000_000),
            goldenMinPaidInvoices: String(data.goldenMinPaidInvoices ?? 3),
            defaultWholesalePercentage: String(data.defaultWholesalePercentage ?? 10),
            defaultRetailPercentage: String(data.defaultRetailPercentage ?? 20),
            defaultSupermarketPercentage: String(data.defaultSupermarketPercentage ?? 15),
          }));
        }
      })
      .catch(() => undefined);
  }, []);

  const downloadExport = async () => {
    setExporting(true);
    setMessage('');
    setError('');
    try {
      const res = await fetch('/api/backup');
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'خطا در خروجی');
        return;
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `ario-backup-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMessage(
        `خروجی آماده شد — ${(data.totalDocs || 0).toLocaleString('fa-IR')} رکورد دانلود شد`,
      );
    } catch {
      setError('خطا در ارتباط با سرور برای Export');
    } finally {
      setExporting(false);
    }
  };

  const runImport = async () => {
    setError('');
    setMessage('');
    if (!password.trim()) {
      setError('رمز بک‌آپ را وارد کنید (پیش‌فرض: ario-delete-2026)');
      return;
    }
    if (!selectedFile) {
      setError('ابتدا فایل JSON بک‌آپ را انتخاب کنید');
      fileRef.current?.click();
      return;
    }

    const ok = window.confirm(
      mode === 'replace'
        ? 'هشدار: حالت «جایگزین کامل» داده‌های فعلی را پاک می‌کند و از فایل پر می‌کند. ادامه؟'
        : 'حالت «ادغام»: رکوردهای هم‌شناسه به‌روز می‌شوند. ادامه؟',
    );
    if (!ok) return;

    setImporting(true);
    try {
      const text = await selectedFile.text();
      const payload = JSON.parse(text);
      if (!payload.collections || typeof payload.collections !== 'object') {
        setError('فایل بک‌آپ معتبر نیست (collections یافت نشد)');
        return;
      }

      const res = await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          password: password.trim(),
          mode,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || data.error || 'خطا در ایمپورت');
        return;
      }
      setMessage(
        `ایمپورت موفق — ${Number(data.total || 0).toLocaleString('fa-IR')} رکورد (${
          data.mode === 'merge' ? 'ادغام' : 'جایگزین'
        })`,
      );
      setPassword('');
      setSelectedFile(null);
      if (fileRef.current) fileRef.current.value = '';
    } catch (e) {
      setError(
        e instanceof SyntaxError
          ? 'فایل JSON نامعتبر است'
          : 'خطا در ارتباط با سرور برای Import',
      );
    } finally {
      setImporting(false);
    }
  };

  const saveAppSettings = async () => {
    setSavingSettings(true);
    setError('');
    setMessage('');
    try {
      const body: Record<string, unknown> = {
        autoGradeEnabled: settingsForm.autoGradeEnabled,
        goldenMinInvoiceCount: Number(settingsForm.goldenMinInvoiceCount) || 0,
        goldenMinTotalAmount: Number(settingsForm.goldenMinTotalAmount) || 0,
        goldenMinPaidInvoices: Number(settingsForm.goldenMinPaidInvoices) || 0,
        defaultWholesalePercentage: Number(settingsForm.defaultWholesalePercentage) || 0,
        defaultRetailPercentage: Number(settingsForm.defaultRetailPercentage) || 0,
        defaultSupermarketPercentage: Number(settingsForm.defaultSupermarketPercentage) || 0,
      };
      if (settingsForm.deletePassword.trim()) body.deletePassword = settingsForm.deletePassword.trim();
      if (settingsForm.editPurchasePassword.trim()) {
        body.editPurchasePassword = settingsForm.editPurchasePassword.trim();
      }
      if (settingsForm.deletePassword.trim() || settingsForm.editPurchasePassword.trim()) {
        body.currentDeletePassword = settingsForm.currentDeletePassword.trim();
      }

      const res = await fetch('/api/app-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'خطا در ذخیره تنظیمات');
        return;
      }
      setAppSettings(data);
      setSettingsForm((f) => ({
        ...f,
        deletePassword: '',
        editPurchasePassword: '',
        currentDeletePassword: '',
      }));
      setMessage('تنظیمات امنیت و گریدبندی ذخیره شد');
    } catch {
      setError('خطا در ذخیره تنظیمات');
    } finally {
      setSavingSettings(false);
    }
  };

  const runRecalculateGrades = async () => {
    setRecalculating(true);
    try {
      const res = await fetch('/api/customers/recalculate-grades', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'خطا در گریدبندی');
        return;
      }
      setMessage(`${Number(data.updated || 0).toLocaleString('fa-IR')} مشتری گریدبندی شد`);
    } finally {
      setRecalculating(false);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">تنظیمات</h1>
        <p className="text-sm text-[var(--muted)] mt-1">رمزها · گرید مشتری · بک‌آپ · PWA</p>
      </div>

      <Card title="رمزهای عملیاتی">
        <p className="text-sm text-[var(--muted)] mb-4">
          رمز فعلی حذف:{' '}
          <code className="text-xs bg-[var(--surface-2)] px-1.5 py-0.5 rounded">
            {appSettings.deletePassword ? '••••••••' : 'ario-delete-2026 (پیش‌فرض)'}
          </code>
        </p>
        <div className="space-y-3">
          <div>
            <label className="form-label">رمز فعلی (برای تغییر رمزها) *</label>
            <input
              type="password"
              className="form-input"
              value={settingsForm.currentDeletePassword}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, currentDeletePassword: e.target.value })
              }
              autoComplete="off"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="form-label">رمز جدید حذف / بک‌آپ</label>
              <input
                type="password"
                className="form-input"
                value={settingsForm.deletePassword}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, deletePassword: e.target.value })
                }
                placeholder="خالی = بدون تغییر"
              />
            </div>
            <div>
              <label className="form-label">رمز جدید ویرایش فاکتور خرید</label>
              <input
                type="password"
                className="form-input"
                value={settingsForm.editPurchasePassword}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, editPurchasePassword: e.target.value })
                }
                placeholder="خالی = بدون تغییر"
              />
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={savingSettings}
            onClick={saveAppSettings}
          >
            {savingSettings ? '…' : 'ذخیره رمزها'}
          </button>
        </div>
      </Card>

      <Card title="گریدبندی مشتری (دستی / خودکار)">
        <p className="text-sm text-[var(--muted)] mb-4">
          در حالت خودکار، مشتریانی که به آستانه برسند «طلایی» می‌شوند. در لیست مشتریان می‌توانید
          گرید را دستی هم تنظیم کنید.
        </p>
        <div className="space-y-3">
          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={settingsForm.autoGradeEnabled}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, autoGradeEnabled: e.target.checked })
              }
            />
            گریدبندی خودکار فعال
          </label>
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">حداقل تعداد فاکتور (طلایی)</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={settingsForm.goldenMinInvoiceCount}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, goldenMinInvoiceCount: e.target.value })
                }
              />
            </div>
            <div>
              <label className="form-label">حداقل جمع خرید تومان</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={settingsForm.goldenMinTotalAmount}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, goldenMinTotalAmount: e.target.value })
                }
              />
            </div>
            <div>
              <label className="form-label">حداقل فاکتور پرداخت‌شده</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={settingsForm.goldenMinPaidInvoices}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, goldenMinPaidInvoices: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary"
              disabled={savingSettings}
              onClick={saveAppSettings}
            >
              ذخیره قوانین گرید
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={recalculating}
              onClick={runRecalculateGrades}
            >
              {recalculating ? '…' : 'محاسبه مجدد همه مشتریان'}
            </button>
          </div>
        </div>
      </Card>

      <Card title="قیمت‌دهی پیش‌فرض محصولات">
        <p className="text-sm text-[var(--muted)] mb-4">
          درصدهای پیش‌فرض سود. در صفحه محصولات می‌توانید همین مقادیر را یکجا روی همه محصولات اعمال
          کنید. هر محصول جداگانه هم در ویرایش قابل تنظیم است.
        </p>
        <div className="grid sm:grid-cols-3 gap-3 mb-3">
          <div>
            <label className="form-label">سود عمده %</label>
            <input
              type="number"
              min={0}
              className="form-input"
              value={settingsForm.defaultWholesalePercentage}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, defaultWholesalePercentage: e.target.value })
              }
            />
          </div>
          <div>
            <label className="form-label">سود سوپرمارکت %</label>
            <input
              type="number"
              min={0}
              className="form-input"
              value={settingsForm.defaultSupermarketPercentage}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, defaultSupermarketPercentage: e.target.value })
              }
            />
          </div>
          <div>
            <label className="form-label">سود تکی %</label>
            <input
              type="number"
              min={0}
              className="form-input"
              value={settingsForm.defaultRetailPercentage}
              onChange={(e) =>
                setSettingsForm({ ...settingsForm, defaultRetailPercentage: e.target.value })
              }
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            disabled={savingSettings}
            onClick={saveAppSettings}
          >
            ذخیره درصدهای پیش‌فرض
          </button>
          <a href="/admin/products" className="btn btn-secondary">
            اعمال روی محصولات
          </a>
        </div>
      </Card>

      <Card title="نصب PWA (اپ موبایل)">
        <p className="text-sm text-[var(--muted)]">
          در Chrome یا Safari از منوی مرورگر «Add to Home Screen» / «نصب برنامه» را بزنید. آیکون
          آریو روی صفحه اصلی اضافه می‌شود و بدون نوار آدرس باز می‌شود.
        </p>
      </Card>

      <Card title="بک‌آپ و بازیابی">
        <p className="text-sm text-[var(--muted)] mb-5">
          از سیستم فعلی Export بگیرید. روی سرور جدید همان فایل را Import کنید تا داده‌ها بالا بیاید.
          رمز پیش‌فرض: <code className="text-xs bg-[var(--surface-2)] px-1.5 py-0.5 rounded">ario-delete-2026</code>
        </p>

        {/* Export */}
        <div className="rounded-xl border border-[var(--border)] p-4 mb-4 space-y-3">
          <p className="text-sm font-semibold">۱) خروجی گرفتن (Export)</p>
          <button
            type="button"
            className="btn btn-primary"
            disabled={exporting}
            onClick={downloadExport}
          >
            {exporting ? 'در حال آماده‌سازی…' : 'دانلود فایل Export'}
          </button>
        </div>

        {/* Import */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
          <p className="text-sm font-semibold text-emerald-950">۲) وارد کردن (Import)</p>

          <div>
            <label className="form-label">رمز بک‌آپ *</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="ario-delete-2026"
              autoComplete="off"
            />
          </div>

          <div>
            <label className="form-label">حالت ایمپورت</label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode('replace')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'replace'
                    ? 'bg-red-600 text-white'
                    : 'bg-white border border-[var(--border)]'
                }`}
              >
                جایگزین کامل
              </button>
              <button
                type="button"
                onClick={() => setMode('merge')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${
                  mode === 'merge'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-[var(--border)]'
                }`}
              >
                ادغام
              </button>
            </div>
          </div>

          <div>
            <label className="form-label">فایل بک‌آپ (JSON)</label>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
              disabled={importing}
              onChange={(e) => {
                const f = e.target.files?.[0] || null;
                setSelectedFile(f);
                setError('');
                setMessage(f ? `فایل انتخاب شد: ${f.name}` : '');
              }}
            />
            {selectedFile && (
              <p className="text-xs text-emerald-800 mt-1">
                آماده ایمپورت: {selectedFile.name} (
                {(selectedFile.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>

          <button
            type="button"
            className="btn btn-success w-full sm:w-auto"
            disabled={importing}
            onClick={runImport}
          >
            {importing ? 'در حال ایمپورت…' : 'شروع Import'}
          </button>
        </div>

        {error && (
          <p className="mt-3 text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
        {message && !error && (
          <p className="mt-3 text-sm text-emerald-900 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
            {message}
          </p>
        )}
      </Card>

      <Card title="زبان و جهت">
        <p className="text-sm text-[var(--muted)] mb-3">
          پیش‌فرض: {locales[defaultLocale].nativeName} ({locales[defaultLocale].dir})
        </p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(locales).map(([code, meta]) => (
            <span
              key={code}
              className="px-3 py-1.5 rounded-full border border-[var(--border)] text-xs text-[var(--muted)]"
            >
              {meta.nativeName} · {meta.dir}
            </span>
          ))}
        </div>
      </Card>

      <Card title="ارز و بازار">
        <p className="text-sm text-[var(--muted)] mb-3">
          پیش‌فرض: {currencies[defaultCurrency].name} / {markets[defaultCountry].name}
        </p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(currencies).map(([code, meta]) => (
            <span
              key={code}
              className="px-3 py-1.5 rounded-full border border-[var(--border)] text-xs text-[var(--muted)]"
            >
              {code} {meta.symbol}
            </span>
          ))}
        </div>
      </Card>

      <Card title="ماژول‌های آینده">
        <ul className="space-y-2">
          {platformModules.map((m) => (
            <li
              key={m.id}
              className="flex justify-between text-sm py-2 border-b border-[var(--border)] last:border-0"
            >
              <span>
                {m.nameFa} <span className="text-[var(--muted)]">({m.name})</span>
              </span>
              <span className="text-xs text-[var(--muted)]">
                فاز {m.phase} · {m.status}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
      <h2 className="font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}
