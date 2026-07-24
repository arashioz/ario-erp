'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useAutoPhoneSearch, normalizePhone } from '@/hooks/useAutoPhoneSearch';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';
import { suggestSaleTier, type SaleType as TierSaleType } from '@/lib/sale-tier';

type SaleType = TierSaleType;

interface Customer {
  _id: string;
  name: string;
  phone: string;
  address?: string;
  customerType?: string;
  discountPercent?: number;
}

interface Product {
  _id: string;
  name: string;
  wholesalePrice?: number;
  retailPrice?: number;
  supermarketPrice?: number;
  wholesalePercentage?: number;
  retailPercentage?: number;
  supermarketPercentage?: number;
  purchasePrice: number;
  stock: number;
  unit: string;
  unitMode?: 'package' | 'kilo';
  weightPerPackage?: number;
}

interface Marketer {
  _id: string;
  name: string;
}

interface Line {
  productId: string;
  inputMode: 'package' | 'kilo';
  quantity: string;
}

interface SaleInvoice {
  _id: string;
  invoiceNumber: string;
  date: string;
  customer?: { _id: string; name: string; phone: string };
  saleType: SaleType;
  totalAmount: number;
  totalQuantity: number;
  profit?: number;
  profitPercent?: number;
  paymentMethod?: string;
  paymentStatus?: string;
  paymentDueDate?: string;
  payments?: {
    cashAmount: number;
    cardAmount: number;
    checkAmount: number;
    creditAmount: number;
  };
  notes?: string;
}

interface CustomerProfile {
  customer: Customer | null;
  invoices: SaleInvoice[];
  lastPrices: Array<{
    productId: string;
    productName: string;
    unitPrice: number;
    date: string;
    invoiceNumber: string;
  }>;
  summary: {
    invoiceCount: number;
    totalAmount: number;
    totalProfit?: number;
  };
}

const TYPE_LABEL: Record<SaleType, string> = {
  wholesale: 'عمده',
  retail: 'تکی',
  supermarket: 'سوپرمارکتی',
};

function roundTo1000(n: number) {
  return Math.round(n / 1000) * 1000;
}

function calcPrice(p: Product, type: SaleType) {
  if (type === 'wholesale') {
    if (p.wholesalePrice) return roundTo1000(p.wholesalePrice);
    return roundTo1000(p.purchasePrice * (1 + (p.wholesalePercentage || 0) / 100));
  }
  if (type === 'supermarket') {
    if (p.supermarketPrice) return roundTo1000(p.supermarketPrice);
    if (p.supermarketPercentage) {
      return roundTo1000(p.purchasePrice * (1 + p.supermarketPercentage / 100));
    }
    if (p.retailPrice) return roundTo1000(p.retailPrice);
    return roundTo1000(p.purchasePrice * (1 + (p.retailPercentage || 0) / 100));
  }
  if (p.retailPrice) return roundTo1000(p.retailPrice);
  return roundTo1000(p.purchasePrice * (1 + (p.retailPercentage || 0) / 100));
}

function lineQty(product: Product | undefined, line: Line) {
  if (!product) return { packages: 0, kg: 0 };
  const wpp = Number(product.weightPerPackage) || 0;
  const q = Number(line.quantity) || 0;
  if (wpp > 0 && line.inputMode === 'kilo') {
    return { packages: Math.round((q / wpp) * 1000) / 1000, kg: q };
  }
  if (wpp > 0) {
    return { packages: q, kg: Math.round(q * wpp * 1000) / 1000 };
  }
  return { packages: q, kg: 0 };
}

export default function SalesInvoicesPage() {
  const [invoices, setInvoices] = useState<SaleInvoice[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [marketers, setMarketers] = useState<Marketer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<SaleType | ''>('');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [saleType, setSaleType] = useState<SaleType>('wholesale');
  const [saleTypeLocked, setSaleTypeLocked] = useState(false);
  const [phone, setPhone] = useState('');
  const [customerQuery, setCustomerQuery] = useState('');
  const [customerSuggestions, setCustomerSuggestions] = useState<Customer[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [creatingCustomer, setCreatingCustomer] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', address: '', customerType: 'wholesale' });
  const [lines, setLines] = useState<Line[]>([{ productId: '', inputMode: 'package', quantity: '' }]);
  const [marketer, setMarketer] = useState('');
  const [notes, setNotes] = useState('');
  const [payments, setPayments] = useState({
    cashAmount: '',
    cardAmount: '',
    checkAmount: '',
    creditAmount: '',
  });
  const [fullCard, setFullCard] = useState(true);
  const [productSearch, setProductSearch] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [profitToday, setProfitToday] = useState({ daily: 0, monthly: 0, dailyPct: 0, monthlyPct: 0 });
  const [showShortcuts, setShowShortcuts] = useState(false);
  const customerInputRef = useRef<HTMLInputElement>(null);
  const productSearchRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const qtyRefs = useRef<(HTMLInputElement | null)[]>([]);

  const fetchList = useCallback(async () => {
    try {
      const qs = new URLSearchParams();
      if (filterType) qs.set('saleType', filterType);
      if (search) qs.set('search', search);
      const [invRes, pRes, mRes, accRes] = await Promise.all([
        fetch(`/api/sales-invoices?${qs}`),
        fetch('/api/products'),
        fetch('/api/marketers'),
        fetch('/api/stats/accounting'),
      ]);
      const inv = await invRes.json();
      setInvoices(Array.isArray(inv) ? inv : []);
      const p = await pRes.json();
      setProducts(Array.isArray(p) ? p : []);
      const m = await mRes.json();
      setMarketers(Array.isArray(m) ? m : []);
      if (accRes.ok) {
        const a = await accRes.json();
        const now = new Date();
        const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10);
        const dayRes = await fetch(`/api/stats/accounting?from=${dayStart}&to=${dayStart}`);
        const day = dayRes.ok ? await dayRes.json() : { profit: 0, profitPercent: 0 };
        setProfitToday({
          daily: day.profit || 0,
          monthly: a.profit || 0,
          dailyPct: day.profitPercent || 0,
          monthlyPct: a.profitPercent || 0,
        });
      }
    } finally {
      setLoading(false);
    }
  }, [filterType, search]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const lookupPhone = async (p: string) => {
    const phoneNum = normalizePhone(p);
    if (phoneNum.length < 10) return;
    setCreatingCustomer(false);
    const [byPhone, stats] = await Promise.all([
      fetch(`/api/customers/by-phone/${encodeURIComponent(phoneNum)}`),
      fetch(`/api/stats/customer/${encodeURIComponent(phoneNum)}`),
    ]);
    const cust = byPhone.ok ? await byPhone.json() : null;
    const prof = stats.ok ? await stats.json() : null;
    setProfile(prof);
    if (cust && cust._id) {
      setCustomer(cust);
      setCreatingCustomer(false);
    } else {
      setCustomer(null);
      setCreatingCustomer(true);
      setNewCustomer({ name: '', address: '', customerType: saleType === 'wholesale' ? 'wholesale' : 'retail' });
    }
  };

  useAutoPhoneSearch(phone, (p) => lookupPhone(p));

  useEffect(() => {
    const q = customerQuery.trim();
    if (q.length < 2) {
      setCustomerSuggestions([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/customers?search=${encodeURIComponent(q)}`);
        const data = await res.json();
        setCustomerSuggestions(Array.isArray(data) ? data.slice(0, 12) : []);
        setShowSuggestions(true);
      } catch {
        setCustomerSuggestions([]);
      }
    }, 280);
    return () => clearTimeout(t);
  }, [customerQuery]);

  const pickCustomer = async (c: Customer) => {
    setCustomer(c);
    setPhone(c.phone);
    setCustomerQuery(`${c.name} · ${c.phone}`);
    setShowSuggestions(false);
    setCreatingCustomer(false);
    await lookupPhone(c.phone);
  };

  const deleteInvoice = async (id: string) => {
    const password = window.prompt('رمز حذف فاکتور را وارد کنید:');
    if (!password) return;
    if (!confirm('فاکتور حذف و موجودی برگشت داده شود؟')) return;
    const res = await fetch(`/api/sales-invoices/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data.message || 'حذف نشد');
      return;
    }
    fetchList();
  };

  const createCustomerQuick = async () => {
    if (!phone.trim() || !newCustomer.name.trim()) {
      alert('نام و شماره الزامی است');
      return;
    }
    const res = await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newCustomer.name.trim(),
        phone: phone.trim(),
        address: newCustomer.address || undefined,
        customerType: newCustomer.customerType,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.message || data.error || 'خطا در ساخت مشتری');
      return;
    }
    setCustomer(data);
    setCreatingCustomer(false);
    await lookupPhone(phone);
  };

  const preview = useMemo(() => {
    let total = 0;
    let cost = 0;
    let totalKg = 0;
    let totalPackages = 0;
    const details = lines
      .filter((l) => l.productId && Number(l.quantity) > 0)
      .map((l) => {
        const p = products.find((x) => x._id === l.productId)!;
        const { packages, kg } = lineQty(p, l);
        const unitPrice = calcPrice(p, saleType);
        const lineTotal = roundTo1000(packages * unitPrice);
        const lineCost = roundTo1000(packages * (p.purchasePrice || 0));
        total += lineTotal;
        cost += lineCost;
        totalKg += kg;
        totalPackages += packages;
        const last = profile?.lastPrices?.find((x) => x.productId === l.productId);
        return { p, packages, kg, unitPrice, lineTotal, lineCost, last };
      });
    const profit = total - cost;
    const tier = suggestSaleTier(totalKg, totalPackages);
    return {
      details,
      total,
      cost,
      profit,
      profitPercent: total > 0 ? Math.round((profit / total) * 1000) / 10 : 0,
      totalKg,
      totalPackages,
      tier,
    };
  }, [lines, products, saleType, profile]);

  /** پیشنهاد خودکار عمده/خرد بر اساس تعداد — مگر کاربر دستی قفل کرده باشد */
  useEffect(() => {
    if (!showModal || saleTypeLocked) return;
    if (preview.tier.band === 'unknown') return;
    if (preview.tier.recommended !== saleType) {
      setSaleType(preview.tier.recommended);
    }
  }, [preview.tier.recommended, preview.tier.band, saleTypeLocked, showModal, saleType]);

  const paidSum =
    (Number(payments.cashAmount) || 0) +
    (Number(payments.cardAmount) || 0) +
    (Number(payments.checkAmount) || 0);
  const creditAuto = fullCard ? 0 : Math.max(0, preview.total - paidSum);

  useEffect(() => {
    if (fullCard && preview.total > 0) {
      setPayments({
        cashAmount: '',
        cardAmount: String(preview.total),
        checkAmount: '',
        creditAmount: '',
      });
    }
  }, [fullCard, preview.total]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim();
    if (!q) return products;
    return products.filter((p) => p.name.includes(q));
  }, [products, productSearch]);

  const bumpQty = (idx: number, delta: number) => {
    const next = [...lines];
    const cur = Number(next[idx].quantity) || 0;
    const n = Math.max(0, Math.round((cur + delta) * 1000) / 1000);
    next[idx] = { ...next[idx], quantity: n ? String(n) : '' };
    setLines(next);
    setSaleTypeLocked(false);
  };

  const addProductLine = useCallback(() => {
    setLines((prev) => {
      const next = [...prev, { productId: '', inputMode: 'package' as const, quantity: '1' }];
      requestAnimationFrame(() => {
        const el = document.querySelector<HTMLSelectElement>(
          `[data-line-product="${next.length - 1}"]`,
        );
        el?.focus();
      });
      return next;
    });
  }, []);

  /** شورتکات کیبورد داخل مودال فاکتور */
  useEffect(() => {
    if (!showModal) return;

    const isTypingTarget = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    };

    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (showShortcuts) {
          setShowShortcuts(false);
          return;
        }
        setShowModal(false);
        return;
      }

      if (e.key === '?' && !isTypingTarget(e.target)) {
        e.preventDefault();
        setShowShortcuts((v) => !v);
        return;
      }

      if (e.key === 'F1') {
        e.preventDefault();
        setShowShortcuts((v) => !v);
        return;
      }

      if (mod && e.key === 'Enter') {
        e.preventDefault();
        formRef.current?.requestSubmit();
        return;
      }

      if ((e.key === 'F2' || (mod && (e.key === 'n' || e.key === 'N'))) && !e.altKey) {
        e.preventDefault();
        addProductLine();
        return;
      }

      if (e.key === 'F3') {
        e.preventDefault();
        productSearchRef.current?.focus();
        productSearchRef.current?.select();
        return;
      }

      if (e.key === 'F4') {
        e.preventDefault();
        customerInputRef.current?.focus();
        customerInputRef.current?.select();
        return;
      }

      if (e.altKey && !mod && ['1', '2', '3'].includes(e.key)) {
        e.preventDefault();
        const map: Record<string, SaleType> = {
          '1': 'wholesale',
          '2': 'supermarket',
          '3': 'retail',
        };
        setSaleType(map[e.key]);
        setSaleTypeLocked(true);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showModal, showShortcuts, addProductLine]);

  useEffect(() => {
    if (!showModal) return;
    const t = setTimeout(() => customerInputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [showModal]);

  const openNew = (type: SaleType) => {
    setSaleType(type);
    setSaleTypeLocked(false);
    setPhone('');
    setCustomerQuery('');
    setCustomerSuggestions([]);
    setShowSuggestions(false);
    setCustomer(null);
    setProfile(null);
    setCreatingCustomer(false);
    setLines([{ productId: '', inputMode: 'package', quantity: '1' }]);
    setProductSearch('');
    setMarketer('');
    setNotes('');
    setFullCard(true);
    setPayments({ cashAmount: '', cardAmount: '', checkAmount: '', creditAmount: '' });
    const d = new Date();
    d.setDate(d.getDate() + 14);
    setDueDate(d.toISOString().slice(0, 10));
    setInvoiceDate(new Date().toISOString().slice(0, 10));
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer?._id && saleType !== 'retail') {
      alert('برای فروش عمده/سوپرمارکتی ابتدا مشتری را انتخاب کنید');
      return;
    }
    const items = lines
      .filter((l) => l.productId && Number(l.quantity) > 0)
      .map((l) => {
        const p = products.find((x) => x._id === l.productId);
        const { packages, kg } = lineQty(p, l);
        return {
          productId: l.productId,
          quantity: packages,
          inputMode: l.inputMode,
          packageCount: packages,
          quantityKg: kg || undefined,
        };
      });
    if (items.length === 0) {
      alert('حداقل یک محصول اضافه کنید');
      return;
    }

    let cash = roundTo1000(Number(payments.cashAmount) || 0);
    let card = roundTo1000(Number(payments.cardAmount) || 0);
    let check = roundTo1000(Number(payments.checkAmount) || 0);
    let credit = roundTo1000(Number(payments.creditAmount) || 0);
    if (fullCard) {
      cash = 0;
      check = 0;
      credit = 0;
      card = roundTo1000(preview.total);
    } else if (!credit && creditAuto > 0 && cash + card + check < preview.total) {
      credit = roundTo1000(creditAuto);
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/sales-invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceNumber: `SAL-${Date.now()}`,
          customer: customer?._id || undefined,
          saleType,
          items,
          payments: {
            cashAmount: cash,
            cardAmount: card,
            checkAmount: check,
            creditAmount: credit,
          },
          paymentDueDate: credit > 0 ? dueDate || undefined : undefined,
          notes: notes || undefined,
          marketer: marketer || undefined,
          date: invoiceDate
            ? new Date(`${invoiceDate}T12:00:00`).toISOString()
            : new Date().toISOString(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'خطا در ثبت فاکتور');
        return;
      }
      setShowModal(false);
      fetchList();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">فاکتورهای فروش</h2>
          <p className="text-sm text-gray-500 mt-1">
            کیلو/بسته · پرداخت ترکیبی · شورتکات کیبورد (داخل فاکتور: F1)
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={() => openNew('wholesale')}>
            + عمده
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => openNew('supermarket')}>
            + سوپرمارکتی
          </button>
          <button type="button" className="btn btn-success" onClick={() => openNew('retail')}>
            + تکی
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <p className="text-xs text-gray-500">سود امروز</p>
          <p className="text-lg font-bold text-emerald-700">{profitToday.daily.toLocaleString('fa-IR')}</p>
          <p className="text-xs text-gray-400">{profitToday.dailyPct.toLocaleString('fa-IR')}٪ حاشیه</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-gray-500">سود ماه</p>
          <p className="text-lg font-bold text-blue-700">{profitToday.monthly.toLocaleString('fa-IR')}</p>
          <p className="text-xs text-gray-400">{profitToday.monthlyPct.toLocaleString('fa-IR')}٪ حاشیه</p>
        </div>
        <div className="card p-4 sm:col-span-2 flex items-end gap-2">
          <div className="flex-1">
            <label className="form-label">جستجوی شماره فاکتور</label>
            <input className="form-input" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select
            className="form-input w-36"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as SaleType | '')}
          >
            <option value="">همه انواع</option>
            <option value="wholesale">عمده</option>
            <option value="supermarket">سوپرمارکتی</option>
            <option value="retail">تکی</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-3 py-3 text-right">شماره</th>
                <th className="px-3 py-3 text-right">مشتری</th>
                <th className="px-3 py-3 text-right">نوع</th>
                <th className="px-3 py-3 text-right">مبلغ</th>
                <th className="px-3 py-3 text-right">سود</th>
                <th className="px-3 py-3 text-right">پرداخت</th>
                <th className="px-3 py-3 text-right">PDF</th>
                <th className="px-3 py-3 text-right">حذف</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {invoices.map((inv) => (
                <tr key={inv._id} className="hover:bg-gray-50">
                  <td className="px-3 py-3 font-mono text-xs">{inv.invoiceNumber}</td>
                  <td className="px-3 py-3">
                    <p className="font-medium">{inv.customer?.name || '—'}</p>
                    <p className="text-xs text-gray-400" dir="ltr">
                      {inv.customer?.phone}
                    </p>
                  </td>
                  <td className="px-3 py-3">{TYPE_LABEL[inv.saleType] || inv.saleType}</td>
                  <td className="px-3 py-3 font-bold">{inv.totalAmount.toLocaleString('fa-IR')}</td>
                  <td className="px-3 py-3 text-emerald-700 text-xs">
                    {(inv.profit || 0).toLocaleString('fa-IR')}
                    {inv.profitPercent != null ? ` (${inv.profitPercent}٪)` : ''}
                  </td>
                  <td className="px-3 py-3 text-xs">
                    {inv.payments ? (
                      <div className="space-y-0.5">
                        {inv.payments.cashAmount > 0 && <p>نقد: {inv.payments.cashAmount.toLocaleString('fa-IR')}</p>}
                        {inv.payments.cardAmount > 0 && <p>کارت: {inv.payments.cardAmount.toLocaleString('fa-IR')}</p>}
                        {inv.payments.checkAmount > 0 && <p>چک: {inv.payments.checkAmount.toLocaleString('fa-IR')}</p>}
                        {inv.payments.creditAmount > 0 && (
                          <p className="text-amber-700">
                            نسیه: {inv.payments.creditAmount.toLocaleString('fa-IR')}
                            {inv.paymentDueDate && (
                              <span className="block text-[10px] text-amber-800/80">
                                سررسید {formatPersianDate(inv.paymentDueDate)}
                              </span>
                            )}
                          </p>
                        )}
                      </div>
                    ) : (
                      inv.paymentMethod || '—'
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <a
                      className="text-emerald-700 text-xs"
                      href={`/api/sales-invoices/${inv._id}/pdf`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      دانلود
                    </a>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      className="text-xs text-red-600"
                      onClick={() => deleteInvoice(inv._id)}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && invoices.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-3 py-10 text-center text-gray-400">
                    فاکتوری نیست
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="card w-full max-w-4xl my-6 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-lg">فاکتور {TYPE_LABEL[saleType]}</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-xs px-2 py-1 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
                  onClick={() => setShowShortcuts((v) => !v)}
                  title="F1"
                >
                  ⌨ شورتکات
                </button>
                <button type="button" className="text-sm text-gray-500" onClick={() => setShowModal(false)}>
                  بستن
                </button>
              </div>
            </div>

            {showShortcuts && (
              <div className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-xs text-blue-950 space-y-1">
                <p className="font-bold text-sm mb-1">میانبرهای کیبورد</p>
                <div className="grid sm:grid-cols-2 gap-x-4 gap-y-1">
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">Ctrl</kbd>+
                    <kbd className="font-mono bg-white/80 px-1 rounded">Enter</kbd> ثبت فاکتور
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">F2</kbd> /{' '}
                    <kbd className="font-mono bg-white/80 px-1 rounded">Ctrl+N</kbd> ردیف محصول جدید
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">F3</kbd> جستجوی محصول
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">F4</kbd> جستجوی مشتری
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">Alt+1/2/3</kbd> عمده / سوپر / تکی
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">Enter</kbd> روی تعداد → ردیف بعدی
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">↑↓</kbd> روی تعداد → کم/زیاد
                  </p>
                  <p>
                    <kbd className="font-mono bg-white/80 px-1 rounded">Esc</kbd> بستن
                  </p>
                </div>
              </div>
            )}

            <div>
              <label className="form-label">تاریخ فاکتور</label>
              <PersianDateInput value={invoiceDate} onChange={setInvoiceDate} />
              <p className="text-[11px] text-gray-400 mt-1">
                پیش‌فرض امروز است — در صورت نیاز تغییر دهید
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-2">
              {(['wholesale', 'supermarket', 'retail'] as SaleType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setSaleType(t);
                    setSaleTypeLocked(true);
                  }}
                  className={`py-2 rounded-xl text-sm font-bold ${
                    saleType === t ? 'bg-blue-600 text-white' : 'bg-gray-100'
                  }`}
                >
                  {TYPE_LABEL[t]}
                </button>
              ))}
            </div>

            {preview.tier.band !== 'unknown' && (
              <div
                className={`rounded-xl border px-3 py-2.5 text-sm ${
                  preview.tier.band === 'wholesale'
                    ? 'bg-blue-50 border-blue-200 text-blue-950'
                    : preview.tier.band === 'retail'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <p className="font-bold">
                  برای این تعداد → قیمت «{preview.tier.customerLabel}» می‌خورد
                </p>
                <p className="text-xs mt-1 opacity-90">{preview.tier.detail}</p>
                {preview.totalKg > 0 && (
                  <p className="text-[11px] mt-1 opacity-70">
                    جمع وزن: {Math.round(preview.totalKg).toLocaleString('fa-IR')} کیلو ·{' '}
                    {preview.totalPackages.toLocaleString('fa-IR')} بسته
                  </p>
                )}
                {saleTypeLocked && preview.tier.recommended !== saleType && (
                  <button
                    type="button"
                    className="mt-2 text-xs font-bold underline"
                    onClick={() => {
                      setSaleType(preview.tier.recommended);
                      setSaleTypeLocked(false);
                    }}
                  >
                    اعمال پیشنهاد ({TYPE_LABEL[preview.tier.recommended]})
                  </button>
                )}
              </div>
            )}

            <div className="relative">
              <label className="form-label">
                {saleType === 'retail'
                  ? 'مشتری (اختیاری — تکی معمولاً لازم نیست)'
                  : 'جستجوی مشتری (نام یا شماره) *'}
              </label>
              <input
                ref={customerInputRef}
                className="form-input"
                value={customerQuery}
                placeholder={
                  saleType === 'retail'
                    ? 'در صورت نیاز نام یا شماره…'
                    : 'نام یا شماره را تایپ کنید…'
                }
                onChange={(e) => {
                  const v = e.target.value;
                  setCustomerQuery(v);
                  setPhone(v);
                  setCustomer(null);
                  setProfile(null);
                  setCreatingCustomer(false);
                  setShowSuggestions(true);
                }}
                onFocus={() => customerSuggestions.length > 0 && setShowSuggestions(true)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' && customerSuggestions.length > 0) {
                    e.preventDefault();
                    setShowSuggestions(true);
                    const first = document.querySelector<HTMLButtonElement>(
                      '[data-customer-suggestion]',
                    );
                    first?.focus();
                  }
                }}
                autoComplete="off"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                {saleType === 'retail'
                  ? 'بدون مشتری هم می‌توانید فاکتور تکی ثبت کنید'
                  : 'با تایپ نام یا بخشی از شماره، لیست مشتریان می‌آید'}
              </p>
              {showSuggestions && customerSuggestions.length > 0 && (
                <ul className="absolute z-20 mt-1 w-full max-h-56 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                  {customerSuggestions.map((c) => (
                    <li key={c._id}>
                      <button
                        type="button"
                        data-customer-suggestion
                        className="w-full text-right px-3 py-2.5 text-sm hover:bg-blue-50 border-b border-gray-50 last:border-0 focus:bg-blue-100 outline-none"
                        onClick={() => pickCustomer(c)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            pickCustomer(c);
                            requestAnimationFrame(() => productSearchRef.current?.focus());
                          }
                          if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            (e.currentTarget.parentElement?.nextElementSibling?.querySelector(
                              'button',
                            ) as HTMLButtonElement | null)?.focus();
                          }
                          if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            const prev = e.currentTarget.parentElement?.previousElementSibling?.querySelector(
                              'button',
                            ) as HTMLButtonElement | null;
                            if (prev) prev.focus();
                            else customerInputRef.current?.focus();
                          }
                        }}
                      >
                        <span className="font-medium block">{c.name}</span>
                        <span className="text-xs text-gray-500" dir="ltr">
                          {c.phone}
                        </span>
                        {c.address && (
                          <span className="text-[11px] text-gray-400 block truncate">{c.address}</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {customer && (
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm space-y-1">
                <p>
                  <strong>{customer.name}</strong>{' '}
                  <span className="text-gray-500" dir="ltr">
                    {customer.phone}
                  </span>
                </p>
                <p className="text-gray-600">{customer.address || 'بدون آدرس'}</p>
                {profile?.summary && (
                  <p className="text-xs text-gray-500">
                    {profile.summary.invoiceCount} فاکتور قبلی · جمع{' '}
                    {profile.summary.totalAmount.toLocaleString('fa-IR')} تومان
                    {profile.summary.totalProfit != null &&
                      ` · سود کل ${profile.summary.totalProfit.toLocaleString('fa-IR')}`}
                  </p>
                )}
                <Link
                  href={`/admin/customer-lookup`}
                  className="text-xs text-blue-700 underline"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      sessionStorage.setItem('lookup_phone', customer.phone);
                    }
                  }}
                >
                  مشاهده کامل سوابق
                </Link>
              </div>
            )}

            {creatingCustomer && (
              <div className="rounded-xl border border-amber-100 bg-amber-50 p-3 space-y-2">
                <p className="text-sm font-bold text-amber-900">مشتری یافت نشد — ساخت سریع</p>
                <input
                  className="form-input"
                  placeholder="نام مشتری *"
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                />
                <input
                  className="form-input"
                  placeholder="آدرس"
                  value={newCustomer.address}
                  onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
                />
                <select
                  className="form-input"
                  value={newCustomer.customerType}
                  onChange={(e) => setNewCustomer({ ...newCustomer, customerType: e.target.value })}
                >
                  <option value="wholesale">عمده</option>
                  <option value="retail">خرده‌فروشی</option>
                </select>
                <button type="button" className="btn btn-primary w-full" onClick={createCustomerQuick}>
                  ساخت مشتری و ادامه
                </button>
              </div>
            )}

            {profile && profile.invoices?.length > 0 && (
              <div className="rounded-xl border p-3 max-h-36 overflow-y-auto text-xs space-y-1">
                <p className="font-bold text-sm mb-1">آخرین فاکتورها</p>
                {profile.invoices.slice(0, 5).map((inv) => (
                  <div key={inv._id} className="flex justify-between gap-2">
                    <span>
                      {inv.invoiceNumber} · {formatPersianDate(inv.date)}
                    </span>
                    <span className="font-medium">{inv.totalAmount.toLocaleString('fa-IR')}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label className="font-semibold text-sm">اقلام فاکتور</label>
                <div className="flex gap-2 items-center">
                  <input
                    ref={productSearchRef}
                    className="form-input w-40 text-sm !py-1.5"
                    placeholder="جستجوی محصول… F3"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const match = filteredProducts[0];
                        if (!match) return;
                        const emptyIdx = lines.findIndex((l) => !l.productId);
                        const idx = emptyIdx >= 0 ? emptyIdx : lines.length;
                        const next = [...lines];
                        const row = {
                          productId: match._id,
                          inputMode:
                            match.unitMode === 'kilo'
                              ? ('kilo' as const)
                              : ('package' as const),
                          quantity: '1',
                        };
                        if (emptyIdx >= 0) next[emptyIdx] = { ...next[emptyIdx], ...row };
                        else next.push(row);
                        setLines(next);
                        setProductSearch('');
                        requestAnimationFrame(() => qtyRefs.current[idx]?.focus());
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary text-xs !py-1.5"
                    onClick={addProductLine}
                    title="F2"
                  >
                    + محصول
                  </button>
                </div>
              </div>
              {lines.map((line, idx) => {
                const p = products.find((x) => x._id === line.productId);
                const { packages, kg } = lineQty(p, line);
                const last = profile?.lastPrices?.find((x) => x.productId === line.productId);
                const hasWpp = !!p?.weightPerPackage;
                return (
                  <div key={idx} className="rounded-xl border border-gray-200 p-3 space-y-3 bg-white shadow-sm">
                    <div className="flex gap-2">
                      <select
                        data-line-product={idx}
                        className="form-input flex-1 text-sm"
                        value={line.productId}
                        onChange={(e) => {
                          const next = [...lines];
                          const prod = products.find((x) => x._id === e.target.value);
                          next[idx] = {
                            ...next[idx],
                            productId: e.target.value,
                            inputMode: prod?.unitMode === 'kilo' ? 'kilo' : 'package',
                            quantity: next[idx].quantity || '1',
                          };
                          setLines(next);
                          requestAnimationFrame(() => qtyRefs.current[idx]?.focus());
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && line.productId) {
                            e.preventDefault();
                            qtyRefs.current[idx]?.focus();
                          }
                        }}
                      >
                        <option value="">انتخاب محصول…</option>
                        {filteredProducts.map((pr) => (
                          <option key={pr._id} value={pr._id}>
                            {pr.name} · موجودی {pr.stock}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="text-red-600 text-xs px-2 shrink-0"
                        onClick={() => setLines(lines.filter((_, i) => i !== idx))}
                      >
                        حذف
                      </button>
                    </div>
                    {p && (
                      <div className="flex flex-wrap items-center gap-2">
                        {hasWpp && (
                          <div className="flex rounded-lg overflow-hidden border text-xs">
                            <button
                              type="button"
                              className={`px-3 py-2 ${line.inputMode === 'package' ? 'bg-blue-600 text-white' : 'bg-gray-50'}`}
                              onClick={() => {
                                const next = [...lines];
                                next[idx] = { ...next[idx], inputMode: 'package' };
                                setLines(next);
                              }}
                            >
                              بسته
                            </button>
                            <button
                              type="button"
                              className={`px-3 py-2 ${line.inputMode === 'kilo' ? 'bg-blue-600 text-white' : 'bg-gray-50'}`}
                              onClick={() => {
                                const next = [...lines];
                                next[idx] = { ...next[idx], inputMode: 'kilo' };
                                setLines(next);
                              }}
                            >
                              کیلو
                            </button>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            className="h-10 w-10 rounded-xl bg-gray-100 font-bold text-lg"
                            onClick={() => bumpQty(idx, line.inputMode === 'kilo' ? -1 : -1)}
                          >
                            −
                          </button>
                          <input
                            ref={(el) => {
                              qtyRefs.current[idx] = el;
                            }}
                            className="form-input w-24 text-center text-base font-semibold"
                            type="number"
                            min={0}
                            step="any"
                            placeholder={line.inputMode === 'kilo' ? 'کیلو' : 'بسته'}
                            value={line.quantity}
                            onChange={(e) => {
                              const next = [...lines];
                              next[idx] = { ...next[idx], quantity: e.target.value };
                              setLines(next);
                              setSaleTypeLocked(false);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'ArrowUp') {
                                e.preventDefault();
                                bumpQty(idx, 1);
                              } else if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                bumpQty(idx, -1);
                              } else if (e.key === 'Enter') {
                                e.preventDefault();
                                if (idx === lines.length - 1) addProductLine();
                                else {
                                  document
                                    .querySelector<HTMLSelectElement>(`[data-line-product="${idx + 1}"]`)
                                    ?.focus();
                                }
                              } else if (e.key === '+' || e.key === '=') {
                                e.preventDefault();
                                bumpQty(idx, 1);
                              } else if (e.key === '-' || e.key === '_') {
                                e.preventDefault();
                                bumpQty(idx, -1);
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="h-10 w-10 rounded-xl bg-blue-600 text-white font-bold text-lg"
                            onClick={() => bumpQty(idx, 1)}
                          >
                            +
                          </button>
                          {line.inputMode === 'package' && (
                            <button
                              type="button"
                              className="h-10 px-2 rounded-xl bg-blue-50 text-blue-800 text-xs font-bold"
                              onClick={() => bumpQty(idx, 5)}
                            >
                              +۵
                            </button>
                          )}
                        </div>
                        {hasWpp && Number(line.quantity) > 0 && (
                          <span className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-lg">
                            {packages.toLocaleString('fa-IR')} بسته · {kg.toLocaleString('fa-IR')} کیلو
                          </span>
                        )}
                        <span className="text-xs font-bold text-emerald-800 mr-auto">
                          {Math.round(
                            (line.inputMode === 'kilo' && hasWpp
                              ? calcPrice(p, saleType) / (p.weightPerPackage || 1)
                              : calcPrice(p, saleType)) * (Number(line.quantity) || 0),
                          ).toLocaleString('fa-IR')}{' '}
                          ت
                        </span>
                      </div>
                    )}
                    {p && last && (
                      <p className="text-[11px] text-amber-800">
                        قیمت قبلی این مشتری: {last.unitPrice.toLocaleString('fa-IR')} (
                        {last.invoiceNumber})
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-sm grid sm:grid-cols-3 gap-2">
              <div>
                <p className="text-xs text-gray-500">جمع فروش</p>
                <p className="font-bold">{preview.total.toLocaleString('fa-IR')}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">سود این فاکتور</p>
                <p className="font-bold text-emerald-700">{preview.profit.toLocaleString('fa-IR')}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">حاشیه</p>
                <p className="font-bold">{preview.profitPercent.toLocaleString('fa-IR')}٪</p>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="font-semibold text-sm">پرداخت</label>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300"
                    checked={fullCard}
                    onChange={(e) => {
                      const on = e.target.checked;
                      setFullCard(on);
                      if (!on) {
                        setPayments({
                          cashAmount: '',
                          cardAmount: '',
                          checkAmount: '',
                          creditAmount: '',
                        });
                      }
                    }}
                  />
                  <span className="font-medium text-blue-900">تمام مبلغ با کارتخوان</span>
                </label>
              </div>
              {!fullCard && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      ['cashAmount', 'نقد'],
                      ['cardAmount', 'کارتخوان'],
                      ['checkAmount', 'چک'],
                      ['creditAmount', 'نسیه'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="form-label">{label}</label>
                      <input
                        className="form-input"
                        type="number"
                        min={0}
                        value={payments[key]}
                        placeholder={key === 'creditAmount' ? String(creditAuto || '') : '0'}
                        onChange={(e) => setPayments({ ...payments, [key]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>
              )}
              {fullCard ? (
                <p className="text-sm text-blue-800 bg-blue-50 rounded-xl px-3 py-2 mt-1">
                  کل فاکتور ({preview.total.toLocaleString('fa-IR')} ت) روی کارتخوان ثبت می‌شود
                </p>
              ) : (
                <p className="text-xs text-gray-500 mt-1">
                  پرداخت‌شده: {paidSum.toLocaleString('fa-IR')} · نسیه پیشنهادی:{' '}
                  {creditAuto.toLocaleString('fa-IR')}
                </p>
              )}
              {!fullCard && (Number(payments.creditAmount) > 0 || creditAuto > 0) && (
                <div className="mt-2">
                  <label className="form-label">سررسید نسیه</label>
                  <PersianDateInput value={dueDate} onChange={setDueDate} />
                  {dueDate && (
                    <p className="text-xs text-amber-800 mt-1">نمایش: {formatPersianDate(dueDate)}</p>
                  )}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-2">
              <div>
                <label className="form-label">بازاریاب</label>
                <select className="form-input" value={marketer} onChange={(e) => setMarketer(e.target.value)}>
                  <option value="">—</option>
                  {marketers.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">توضیحات</label>
                <input className="form-input" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button type="button" className="btn btn-secondary flex-1" onClick={() => setShowModal(false)}>
                انصراف
              </button>
              <button type="submit" className="btn btn-primary flex-1" disabled={submitting}>
                {submitting ? '…' : 'ثبت فاکتور (Ctrl+Enter)'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
