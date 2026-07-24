'use client';

import { useEffect, useMemo, useState, Fragment } from 'react';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';

interface Product {
  _id: string;
  name: string;
  stock: number;
  unit: string;
  purchasePrice: number;
  weightPerPackage?: number;
  wholesalePrice?: number;
  retailPrice?: number;
  wholesalePercentage?: number;
  category?: { _id: string; name: string } | string;
}

interface PurchaseItem {
  _id: string;
  product: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface PurchaseInvoice {
  _id: string;
  invoiceNumber: string;
  date: string;
  supplier: string;
  items: PurchaseItem[];
  totalAmount: number;
  totalQuantity: number;
}

function roundTo1000(n: number) {
  return Math.round(n / 1000) * 1000;
}

export default function PurchaseInvoicesPage() {
  const [invoices, setInvoices] = useState<PurchaseInvoice[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [supplier, setSupplier] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<
    {
      productId: string;
      quantity: string;
      unitPrice: string;
      priceMode: 'package' | 'kilo';
      kiloPrice: string;
    }[]
  >([]);
  const [submitting, setSubmitting] = useState(false);
  const [costMode, setCostMode] = useState<'weighted' | 'last'>('weighted');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [editingInvoice, setEditingInvoice] = useState<PurchaseInvoice | null>(null);
  const [editPassword, setEditPassword] = useState('');

  const fetchInvoices = async () => {
    try {
      const res = await fetch(`/api/purchase-invoices?search=${encodeURIComponent(search)}`);
      const data = await res.json();
      setInvoices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('خطا:', error);
    }
  };

  useEffect(() => {
    fetchInvoices();
    fetchProducts();
  }, [search]);

  const addProductToInvoice = () => {
    setSelectedProducts([
      ...selectedProducts,
      { productId: '', quantity: '', unitPrice: '', priceMode: 'package', kiloPrice: '' },
    ]);
  };

  const removeProductFromInvoice = (index: number) => {
    setSelectedProducts(selectedProducts.filter((_, i) => i !== index));
  };

  const updateSelectedProduct = (index: number, field: string, value: string) => {
    const updated = [...selectedProducts];
    const row = { ...updated[index], [field]: value } as (typeof selectedProducts)[0];

    if (field === 'priceMode') {
      row.priceMode = value as 'package' | 'kilo';
    }

    const p = products.find((x) => x._id === row.productId);
    const wpp = Number(p?.weightPerPackage) || 0;

    if (field === 'kiloPrice' || (field === 'priceMode' && value === 'kilo')) {
      const kilo = Number(field === 'kiloPrice' ? value : row.kiloPrice) || 0;
      if (wpp > 0 && kilo > 0) {
        row.unitPrice = String(roundTo1000(kilo * wpp));
      }
    }
    if (field === 'unitPrice' || (field === 'priceMode' && value === 'package')) {
      const pkg = Number(field === 'unitPrice' ? value : row.unitPrice) || 0;
      if (wpp > 0 && pkg > 0) {
        row.kiloPrice = String(Math.round(pkg / wpp));
      }
    }
    if (field === 'productId') {
      // handled in handleProductSelect
    }

    updated[index] = row;
    setSelectedProducts(updated);
  };

  const handleProductSelect = (index: number, productId: string) => {
    const product = products.find((p) => p._id === productId);
    if (product) {
      const wpp = Number(product.weightPerPackage) || 0;
      const unit = product.purchasePrice || 0;
      const updated = [...selectedProducts];
      updated[index] = {
        ...updated[index],
        productId,
        unitPrice: roundTo1000(unit).toString(),
        kiloPrice: wpp > 0 && unit > 0 ? String(Math.round(unit / wpp)) : '',
      };
      setSelectedProducts(updated);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const invoiceNumber = `PUR-${Date.now()}`;
      const items = selectedProducts
        .filter((item) => item.productId && item.quantity && item.unitPrice)
        .map((item) => ({
          productId: item.productId,
          quantity: Number(item.quantity),
          unitPrice: roundTo1000(Number(item.unitPrice)),
        }));

      if (items.length === 0) {
        alert('حداقل یک محصول انتخاب کنید');
        setSubmitting(false);
        return;
      }

      const res = await fetch('/api/purchase-invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceNumber,
          supplier: supplier || 'تأمین‌کننده عمومی',
          items,
          date: invoiceDate
            ? new Date(`${invoiceDate}T12:00:00`).toISOString()
            : new Date().toISOString(),
          costMode,
        }),
      });

      if (res.ok) {
        setShowModal(false);
        setSupplier('');
        setSelectedProducts([]);
        setCostMode('weighted');
        setInvoiceDate(new Date().toISOString().slice(0, 10));
        fetchInvoices();
        fetchProducts();
        alert(
          costMode === 'weighted'
            ? 'فاکتور ثبت شد — موجودی و میانگین موزون قیمت به‌روز شد'
            : 'فاکتور ثبت شد — موجودی و قیمت پایه با آخرین خرید به‌روز شد',
        );
      } else {
        const error = await res.json().catch(() => ({}));
        alert(error.message || error.error || 'خطا در ثبت فاکتور');
      }
    } catch (error) {
      console.error('خطا:', error);
      alert('خطا در ثبت فاکتور');
    } finally {
      setSubmitting(false);
    }
  };

  const openEdit = (inv: PurchaseInvoice) => {
    setEditingInvoice(inv);
    setSupplier(inv.supplier || '');
    setInvoiceDate(inv.date ? inv.date.slice(0, 10) : new Date().toISOString().slice(0, 10));
    setSelectedProducts(
      (inv.items || []).map((it) => ({
        productId: String(it.product),
        quantity: String(it.quantity),
        unitPrice: String(it.unitPrice),
        priceMode: 'package' as const,
        kiloPrice: '',
      })),
    );
    setEditPassword('');
    setShowModal(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingInvoice) return handleSubmit(e);
    if (!editPassword.trim()) {
      alert('رمز ویرایش فاکتور خرید الزامی است');
      return;
    }

    setSubmitting(true);
    try {
      const items = selectedProducts
        .filter((item) => item.productId && item.quantity && item.unitPrice)
        .map((item) => ({
          productId: item.productId,
          quantity: Number(item.quantity),
          unitPrice: roundTo1000(Number(item.unitPrice)),
        }));

      if (items.length === 0) {
        alert('حداقل یک محصول انتخاب کنید');
        return;
      }

      const res = await fetch(`/api/purchase-invoices/${editingInvoice._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: editPassword,
          supplier: supplier || 'تأمین‌کننده عمومی',
          items,
          date: invoiceDate
            ? new Date(`${invoiceDate}T12:00:00`).toISOString()
            : undefined,
          costMode,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || 'خطا در ویرایش');
        return;
      }

      setShowModal(false);
      setEditingInvoice(null);
      setEditPassword('');
      setSupplier('');
      setSelectedProducts([]);
      fetchInvoices();
      fetchProducts();
      alert('فاکتور خرید ویرایش شد');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    const password = window.prompt('رمز حذف فاکتور خرید را وارد کنید:');
    if (!password) return;
    if (!confirm('فاکتور حذف و موجودی برگشت داده شود؟')) return;

    try {
      const res = await fetch(`/api/purchase-invoices/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        fetchInvoices();
        fetchProducts();
      } else {
        alert(data.message || 'حذف نشد');
      }
    } catch (error) {
      console.error('خطا:', error);
    }
  };

  const getTotalAmount = () => {
    return selectedProducts.reduce((total, item) => {
      if (!item.quantity || !item.unitPrice) return total;
      return total + roundTo1000(Number(item.quantity) * Number(item.unitPrice));
    }, 0);
  };

  const productMeta = (productId: string) => products.find((p) => p._id === productId);
  const categoryOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of products) {
      const catId = typeof p.category === 'object' ? p.category?._id : p.category;
      const catName = typeof p.category === 'object' ? p.category?.name : '';
      if (catId && catName) map.set(catId, catName);
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [products]);

  const categoryReport = useMemo(() => {
    const reportMap = new Map<string, { name: string; amount: number; lines: number }>();
    for (const inv of invoices) {
      for (const it of inv.items || []) {
        const p = products.find((x) => x._id === String(it.product));
        const catId = typeof p?.category === 'object' ? p.category?._id : p?.category;
        const catName = typeof p?.category === 'object' ? p.category?.name : 'بدون دسته';
        const key = catId || 'uncategorized';
        const prev = reportMap.get(key) || { name: catName || 'بدون دسته', amount: 0, lines: 0 };
        prev.amount += roundTo1000(it.totalPrice || it.quantity * it.unitPrice);
        prev.lines += 1;
        reportMap.set(key, prev);
      }
    }
    return Array.from(reportMap.values()).sort((a, b) => b.amount - a.amount);
  }, [invoices, products]);

  const visibleInvoices = useMemo(() => {
    if (categoryFilter === 'all') return invoices;
    return invoices.filter((inv) =>
      (inv.items || []).some((it) => {
        const p = products.find((x) => x._id === String(it.product));
        const catId = typeof p?.category === 'object' ? p.category?._id : p?.category;
        return catId === categoryFilter;
      }),
    );
  }, [invoices, products, categoryFilter]);

  const visibleTotals = useMemo(() => {
    let invoiceCount = 0;
    let itemCount = 0;
    let quantity = 0;
    let amount = 0;
    for (const inv of visibleInvoices) {
      invoiceCount += 1;
      itemCount += inv.items?.length || 0;
      quantity += Number(inv.totalQuantity) || 0;
      amount += roundTo1000(Number(inv.totalAmount) || 0);
    }
    return { invoiceCount, itemCount, quantity, amount: roundTo1000(amount) };
  }, [visibleInvoices]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">فاکتورهای خرید</h2>
          <p className="text-gray-500 text-sm mt-1">
            با ثبت خرید، موجودی انبار و قیمت خرید به‌روز می‌شود تا بتوانید همان کالا را بفروشید
          </p>
        </div>
        <button
          onClick={() => {
            setEditingInvoice(null);
            setSelectedProducts([]);
            setSupplier('');
            setCostMode('weighted');
            setInvoiceDate(new Date().toISOString().slice(0, 10));
            setEditPassword('');
            setShowModal(true);
          }}
          className="btn btn-success gap-2"
        >
          <span>+</span>
          فاکتور خرید جدید
        </button>
      </div>

      <div className="card p-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="جستجو بر اساس شماره فاکتور یا تأمین‌کننده..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">همه دسته‌بندی‌ها</option>
            {categoryOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {categoryReport.length > 0 && (
        <div className="card p-4">
          <h4 className="font-bold text-gray-800 mb-3">ریپورت خرید بر اساس دسته‌بندی</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {categoryReport.map((r) => (
              <div key={r.name} className="rounded-lg border border-stone-200 px-3 py-2 text-sm">
                <p className="font-semibold text-stone-800">{r.name}</p>
                <p className="text-stone-500 text-xs">{r.lines.toLocaleString('fa-IR')} ردیف</p>
                <p className="font-bold text-blue-700 mt-1">
                  {roundTo1000(r.amount).toLocaleString('fa-IR')} تومان
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header flex justify-between items-center">
          <h3 className="font-bold text-gray-800">لیست فاکتورهای خرید</h3>
          <span className="text-sm text-gray-500">{visibleInvoices.length} فاکتور</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">شماره</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">تأمین‌کننده</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">تاریخ</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">اقلام</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">مبلغ کل</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {visibleInvoices.map((invoice) => {
                const open = expanded === invoice._id;
                return (
                  <Fragment key={invoice._id}>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm font-medium text-gray-900">
                          {invoice.invoiceNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{invoice.supplier || '-'}</td>
                      <td className="px-4 py-3 text-gray-600">
                        {formatPersianDate(invoice.date)}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {invoice.items?.length || 0} کالا ·{' '}
                        {(invoice.totalQuantity || 0).toLocaleString('fa-IR')} واحد
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-bold text-green-600">
                          {roundTo1000(invoice.totalAmount).toLocaleString('fa-IR')} تومان
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setExpanded(open ? null : invoice._id)}
                            className="px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100"
                          >
                            {open ? 'بستن' : 'جزئیات'}
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(invoice)}
                            className="px-3 py-1.5 text-sm bg-amber-50 text-amber-800 rounded-lg hover:bg-amber-100"
                          >
                            ویرایش
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(invoice._id)}
                            className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                          >
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                    {open && (
                      <tr className="bg-stone-50">
                        <td colSpan={6} className="px-4 py-4">
                          <p className="text-xs font-semibold text-stone-500 mb-2">
                            جزئیات خرید — چه چیزی به چه قیمتی
                          </p>
                          <table className="min-w-full text-sm">
                            <thead>
                              <tr className="text-stone-500 border-b border-stone-200">
                                <th className="py-2 text-right font-medium">محصول</th>
                                <th className="py-2 text-right font-medium">تعداد</th>
                                <th className="py-2 text-right font-medium">قیمت واحد</th>
                                <th className="py-2 text-right font-medium">جمع ردیف</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(invoice.items || []).map((it, i) => (
                                <tr key={it._id || i} className="border-b border-stone-100">
                                  <td className="py-2 font-medium">{it.productName}</td>
                                  <td className="py-2">{it.quantity.toLocaleString('fa-IR')}</td>
                                  <td className="py-2">
                                    {roundTo1000(it.unitPrice).toLocaleString('fa-IR')} تومان
                                  </td>
                                  <td className="py-2 font-semibold text-green-700">
                                    {roundTo1000(it.totalPrice || it.quantity * it.unitPrice).toLocaleString('fa-IR')}{' '}
                                    تومان
                                  </td>
                                </tr>
                              ))}
                              <tr className="bg-stone-100/70 font-semibold text-stone-800">
                                <td className="py-2">جمع</td>
                                <td className="py-2">
                                  {(invoice.items || [])
                                    .reduce((s, it) => s + (Number(it.quantity) || 0), 0)
                                    .toLocaleString('fa-IR')}
                                </td>
                                <td className="py-2">
                                  {roundTo1000(
                                    (invoice.items || []).reduce(
                                      (s, it) => s + (Number(it.totalPrice || it.quantity * it.unitPrice) || 0),
                                      0,
                                    ) /
                                      Math.max(
                                        1,
                                        (invoice.items || []).reduce(
                                          (s, it) => s + (Number(it.quantity) || 0),
                                          0,
                                        ),
                                      ),
                                  ).toLocaleString('fa-IR')}{' '}
                                  تومان
                                </td>
                                <td className="py-2 text-green-800">
                                  {roundTo1000(
                                    (invoice.items || []).reduce(
                                      (s, it) => s + (Number(it.totalPrice || it.quantity * it.unitPrice) || 0),
                                      0,
                                    ),
                                  ).toLocaleString('fa-IR')}{' '}
                                  تومان
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
              {visibleInvoices.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    هنوز فاکتوری ثبت نشده
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-200 bg-stone-50 font-semibold">
                <td className="px-4 py-3 text-gray-700">جمع کل</td>
                <td className="px-4 py-3 text-gray-700">—</td>
                <td className="px-4 py-3 text-gray-700">
                  {visibleTotals.itemCount.toLocaleString('fa-IR')} قلم ·{' '}
                  {visibleTotals.quantity.toLocaleString('fa-IR')} واحد
                </td>
                <td className="px-4 py-3 text-green-700">
                  {visibleTotals.amount.toLocaleString('fa-IR')} تومان
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {visibleTotals.invoiceCount.toLocaleString('fa-IR')} فاکتور
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">
                {editingInvoice ? 'ویرایش فاکتور خرید' : 'ثبت فاکتور خرید'}
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                {editingInvoice
                  ? 'موجودی و حسابداری با رمز ویرایش به‌روز می‌شود'
                  : 'موجودی افزایش می‌یابد و قیمت تمام‌شده محصول به‌روز می‌شود (میانگین موزون یا آخرین خرید)'}
              </p>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-6">
              {editingInvoice && (
                <div>
                  <label className="form-label">رمز ویرایش فاکتور خرید *</label>
                  <input
                    type="password"
                    className="form-input"
                    value={editPassword}
                    onChange={(e) => setEditPassword(e.target.value)}
                    placeholder="از تنظیمات اپ قابل تغییر است"
                    autoComplete="off"
                  />
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">تاریخ فاکتور</label>
                  <PersianDateInput value={invoiceDate} onChange={setInvoiceDate} />
                  <p className="text-[11px] text-gray-400 mt-1">پیش‌فرض امروز — قابل تغییر</p>
                </div>
                <div>
                  <label className="form-label">نام تأمین‌کننده</label>
                  <input
                    type="text"
                    className="form-input"
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    placeholder="نام تأمین‌کننده"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 space-y-2">
                <p className="text-sm font-semibold text-blue-900">نحوه به‌روزرسانی قیمت پایه</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCostMode('weighted')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium ${
                      costMode === 'weighted'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-blue-800 border border-blue-200'
                    }`}
                  >
                    میانگین موزون (پیشنهادی)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCostMode('last')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium ${
                      costMode === 'last'
                        ? 'bg-amber-600 text-white'
                        : 'bg-white text-amber-900 border border-amber-200'
                    }`}
                  >
                    استفاده از آخرین خرید
                  </button>
                </div>
                <p className="text-xs text-blue-800/80">
                  {costMode === 'weighted'
                    ? 'قیمت پایه = (موجودی فعلی × قیمت فعلی + خرید جدید) ÷ موجودی کل'
                    : 'قیمت پایه همان قیمت این فاکتور می‌شود (میانگین نادیده گرفته می‌شود)'}
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="font-semibold text-gray-700">لیست محصولات</label>
                </div>

                <div className="space-y-3">
                  {selectedProducts.map((item, index) => {
                    const p = productMeta(item.productId);
                    const wpp = p?.weightPerPackage || 0;
                    const qty = Number(item.quantity) || 0;
                    const unit = Number(item.unitPrice) || 0;
                    const lineTotal = roundTo1000(qty * unit);
                    const perKg = wpp > 0 && unit > 0 ? Math.round(unit / wpp) : 0;
                    const sellPkg = (() => {
                      const currentBase = Number(p?.purchasePrice) || 0;
                      const currentStock = Number(p?.stock) || 0;
                      const incomingBase = unit;
                      const projectedBase =
                        costMode === 'weighted' && currentStock + qty > 0
                          ? Math.round(
                              ((currentStock * currentBase + qty * incomingBase) /
                                (currentStock + qty)) *
                                1000,
                            ) / 1000
                          : incomingBase;
                      const pct = Number(p?.wholesalePercentage) || 0;
                      if (pct > 0 && projectedBase > 0) {
                        return Math.round(projectedBase * (1 + pct / 100));
                      }
                      if ((Number(p?.wholesalePrice) || 0) > 0 && currentBase > 0 && projectedBase > 0) {
                        const impliedPct = (Number(p?.wholesalePrice) - currentBase) / currentBase;
                        if (impliedPct > 0) return Math.round(projectedBase * (1 + impliedPct));
                      }
                      return Number(p?.wholesalePrice) || 0;
                    })();
                    const sellPerKg = wpp > 0 && sellPkg > 0 ? Math.round(sellPkg / wpp) : 0;
                    return (
                      <div key={index} className="bg-gray-50 p-3 rounded-xl space-y-2">
                        <div className="grid grid-cols-12 gap-3 items-center">
                          <div className="col-span-12 md:col-span-4">
                            <select
                              className="form-select"
                              value={item.productId}
                              onChange={(e) => handleProductSelect(index, e.target.value)}
                            >
                              <option value="">انتخاب محصول</option>
                              {products.map((product) => (
                                <option key={product._id} value={product._id}>
                                  {product.name} (موجودی: {product.stock} {product.unit})
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-6 md:col-span-2">
                            <input
                              type="number"
                              min="1"
                              placeholder="تعداد"
                              className="form-input"
                              value={item.quantity}
                              onChange={(e) =>
                                updateSelectedProduct(index, 'quantity', e.target.value)
                              }
                            />
                          </div>
                          <div className="col-span-6 md:col-span-2">
                            <select
                              className="form-select"
                              value={item.priceMode}
                              onChange={(e) =>
                                updateSelectedProduct(index, 'priceMode', e.target.value)
                              }
                              disabled={!wpp}
                            >
                              <option value="package">قیمت بسته</option>
                              <option value="kilo">قیمت کیلویی</option>
                            </select>
                          </div>
                          <div className="col-span-10 md:col-span-3">
                            {item.priceMode === 'kilo' && wpp > 0 ? (
                              <input
                                type="number"
                                min="0"
                                placeholder="مثلاً ۲۰۰۰۰۰ تومان/کیلو"
                                className="form-input"
                                value={item.kiloPrice}
                                onChange={(e) =>
                                  updateSelectedProduct(index, 'kiloPrice', e.target.value)
                                }
                              />
                            ) : (
                              <input
                                type="number"
                                min="0"
                                placeholder="قیمت واحد خرید (بسته)"
                                className="form-input"
                                value={item.unitPrice}
                                onChange={(e) =>
                                  updateSelectedProduct(index, 'unitPrice', e.target.value)
                                }
                              />
                            )}
                          </div>
                          <div className="col-span-2 md:col-span-1 flex justify-center">
                            <button
                              type="button"
                              onClick={() => removeProductFromInvoice(index)}
                              className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                        {(qty > 0 || unit > 0) && (
                          <div className="text-xs text-gray-600 flex flex-wrap gap-2 px-1">
                            <span>
                              جمع ردیف: <strong>{lineTotal.toLocaleString('fa-IR')}</strong> تومان
                            </span>
                            {wpp > 0 && (
                              <>
                                <span>
                                  وزن: {(qty * wpp).toLocaleString('fa-IR')} کیلو (هر بسته {wpp}
                                  kg)
                                </span>
                                {perKg > 0 && (
                                  <span className="text-blue-900 bg-blue-100 px-2 py-0.5 rounded font-medium">
                                    کیلویی می‌افتد: {perKg.toLocaleString('fa-IR')} تومان
                                  </span>
                                )}
                                {item.priceMode === 'kilo' && Number(item.kiloPrice) > 0 && (
                                  <span className="text-violet-900 bg-violet-50 px-2 py-0.5 rounded font-medium">
                                    قیمت هر بسته:{' '}
                                    {roundTo1000(Number(item.kiloPrice) * wpp).toLocaleString('fa-IR')}{' '}
                                    تومان
                                  </span>
                                )}
                                {sellPkg > 0 && (
                                  <span className="text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded font-bold">
                                    فروش پیشنهادی هر بسته: {roundTo1000(sellPkg).toLocaleString('fa-IR')} تومان
                                  </span>
                                )}
                                {sellPerKg > 0 && (
                                  <span className="text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded">
                                    فروش کیلویی: {roundTo1000(sellPerKg).toLocaleString('fa-IR')} تومان
                                  </span>
                                )}
                              </>
                            )}
                            <span className="text-stone-500 w-full">
                              بعد از ثبت: موجودی +{qty || 0}
                              {costMode === 'weighted'
                                ? ' · قیمت پایه با میانگین موزون به‌روز می‌شود'
                                : ' · قیمت پایه = قیمت همین خرید'}
                              {sellPkg > 0 && (
                                <> · پیشنهاد فروش بر پایه {costMode === 'weighted' ? 'میانگین موزون جدید' : 'قیمت خرید همین ردیف'}</>
                              )}
                              {p && Number(p.purchasePrice) > 0 && (
                                <>
                                  {' '}
                                  · میانگین فعلی:{' '}
                                  {Number(p.purchasePrice).toLocaleString('fa-IR')} تومان/بسته
                                </>
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {selectedProducts.length === 0 && (
                    <div className="text-center py-8 text-gray-400 bg-gray-50 rounded-xl">
                      هنوز محصولی اضافه نشده
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={addProductToInvoice}
                  className="mt-3 w-full py-2.5 rounded-xl border-2 border-dashed border-blue-200 text-blue-600 text-sm font-medium hover:bg-blue-50 transition-colors"
                >
                  + افزودن محصول
                </button>
              </div>

              {selectedProducts.length > 0 && (
                <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-700 text-lg">جمع کل فاکتور:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      {roundTo1000(getTotalAmount()).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingInvoice(null);
                    setEditPassword('');
                    setSelectedProducts([]);
                    setSupplier('');
                  }}
                  className="btn btn-secondary flex-1"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={submitting || selectedProducts.length === 0}
                  className="btn btn-success flex-1 disabled:opacity-50"
                >
                  {submitting
                    ? '…'
                    : editingInvoice
                      ? 'ذخیره ویرایش'
                      : 'ثبت فاکتور'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
