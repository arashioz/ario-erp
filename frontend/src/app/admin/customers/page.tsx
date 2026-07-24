'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface SalesPlanRef {
  _id: string;
  name: string;
  pricingModel?: string;
}

interface Customer {
  _id: string;
  name: string;
  phone: string;
  address?: string;
  customerType?: 'retail' | 'wholesale';
  discountPercent?: number;
  planWholesalePercentage?: number;
  planRetailPercentage?: number;
  salesPlan?: SalesPlanRef | string | null;
  isActive: boolean;
  createdAt: string;
  grade?: 'regular' | 'silver' | 'golden';
  gradeMode?: 'auto' | 'manual';
  totalInvoiceCount?: number;
  totalPurchaseAmount?: number;
}

interface SalesPlan {
  _id: string;
  name: string;
  pricingModel: string;
  isActive: boolean;
}

const GRADE_LABEL: Record<string, string> = {
  regular: 'عادی',
  silver: 'نقره‌ای',
  golden: 'طلایی',
};

const emptyForm = {
  name: '',
  phone: '',
  address: '',
  customerType: 'retail' as 'retail' | 'wholesale',
  discountPercent: '0',
  planWholesalePercentage: '',
  planRetailPercentage: '',
  salesPlan: '',
  grade: 'regular' as 'regular' | 'silver' | 'golden',
  gradeMode: 'auto' as 'auto' | 'manual',
};

function planId(ref?: SalesPlanRef | string | null) {
  if (!ref) return '';
  if (typeof ref === 'string') return ref;
  return ref._id;
}

function planName(ref?: SalesPlanRef | string | null) {
  if (!ref) return '—';
  if (typeof ref === 'object') return ref.name;
  return '—';
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [plans, setPlans] = useState<SalesPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchCustomers = async () => {
    try {
      const [cRes, pRes] = await Promise.all([
        fetch(`/api/customers?search=${encodeURIComponent(search)}`),
        fetch('/api/sales-plans?active=true'),
      ]);
      const cData = await cRes.json();
      const pData = await pRes.json();
      setCustomers(Array.isArray(cData) ? cData : []);
      setPlans(Array.isArray(pData) ? pData : []);
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [search]);

  const buildBody = () => ({
    name: formData.name,
    phone: formData.phone,
    address: formData.address || undefined,
    customerType: formData.customerType,
    discountPercent: Number(formData.discountPercent) || 0,
    planWholesalePercentage: formData.planWholesalePercentage
      ? Number(formData.planWholesalePercentage)
      : undefined,
    planRetailPercentage: formData.planRetailPercentage
      ? Number(formData.planRetailPercentage)
      : undefined,
    salesPlan: formData.salesPlan || null,
    grade: formData.grade,
    gradeMode: formData.gradeMode,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editingCustomer ? `/api/customers/${editingCustomer._id}` : '/api/customers';
      const method = editingCustomer ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildBody()),
      });
      if (res.ok) {
        setShowModal(false);
        setEditingCustomer(null);
        setFormData(emptyForm);
        fetchCustomers();
      } else {
        const error = await res.json();
        alert(error.message || 'خطا در ذخیره مشتری');
      }
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      phone: customer.phone,
      address: customer.address || '',
      customerType: customer.customerType || 'retail',
      discountPercent: String(customer.discountPercent ?? 0),
      planWholesalePercentage:
        customer.planWholesalePercentage != null ? String(customer.planWholesalePercentage) : '',
      planRetailPercentage:
        customer.planRetailPercentage != null ? String(customer.planRetailPercentage) : '',
      salesPlan: planId(customer.salesPlan),
      grade: customer.grade || 'regular',
      gradeMode: customer.gradeMode || 'auto',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('آیا از حذف این مشتری اطمینان دارید؟')) return;
    const res = await fetch(`/api/customers/${id}`, { method: 'DELETE' });
    if (res.ok) fetchCustomers();
  };

  const handleToggleStatus = async (customer: Customer) => {
    const res = await fetch(`/api/customers/${customer._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !customer.isActive }),
    });
    if (res.ok) fetchCustomers();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-start gap-3">
        <div>
          <h1 className="page-title">مشتریان</h1>
          <p className="page-subtitle">تخفیف، پلن فروش اختصاصی و آنالیز خرید</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingCustomer(null);
            setFormData(emptyForm);
            setShowModal(true);
          }}
          className="btn btn-primary"
        >
          + افزودن مشتری
        </button>
      </div>

      <div className="card p-4">
        <input
          type="text"
          placeholder="جستجو با نام یا شماره تماس..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-input"
        />
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--border)] flex justify-between items-center">
          <h3 className="font-semibold">لیست مشتریان</h3>
          <span className="text-sm text-[var(--muted)]">{customers.length} مشتری</span>
        </div>
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>نام</th>
                <th>تماس</th>
                <th>نوع</th>
                <th>گرید</th>
                <th>پلن فروش</th>
                <th>تخفیف</th>
                <th>وضعیت</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer._id}>
                  <td>
                    <Link
                      href={`/admin/customers/${customer._id}`}
                      className="flex items-center gap-3 hover:opacity-80"
                    >
                      <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {customer.name.charAt(0)}
                      </div>
                      <span className="font-medium">{customer.name}</span>
                    </Link>
                  </td>
                  <td>
                    <span className="font-mono text-sm" dir="ltr">
                      {customer.phone}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-info">
                      {customer.customerType === 'wholesale' ? 'عمده' : 'خرد'}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        customer.grade === 'golden'
                          ? 'bg-amber-100 text-amber-900 border-amber-200'
                          : customer.grade === 'silver'
                            ? 'bg-stone-200 text-stone-800'
                            : ''
                      }`}
                    >
                      {GRADE_LABEL[customer.grade || 'regular']}
                      {customer.gradeMode === 'manual' ? ' · دستی' : ''}
                    </span>
                  </td>
                  <td className="text-sm">{planName(customer.salesPlan)}</td>
                  <td>{customer.discountPercent || 0}٪</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(customer)}
                      className={`badge ${customer.isActive ? 'badge-success' : 'badge-danger'}`}
                    >
                      {customer.isActive ? 'فعال' : 'غیرفعال'}
                    </button>
                  </td>
                  <td>
                    <div className="flex gap-2 justify-end">
                      <Link
                        href={`/admin/customers/${customer._id}`}
                        className="btn btn-secondary h-8 text-xs"
                      >
                        آنالیز
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEdit(customer)}
                        className="btn btn-secondary h-8 text-xs"
                      >
                        ویرایش
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(customer._id)}
                        className="btn btn-ghost h-8 text-xs text-red-600"
                      >
                        حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && !loading && (
                <tr>
                  <td colSpan={8} className="empty-state">
                    هنوز مشتری اضافه نشده
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-panel max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[var(--border)]">
              <h3 className="font-bold text-lg">
                {editingCustomer ? 'ویرایش مشتری' : 'افزودن مشتری جدید'}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="form-label">نام *</label>
                <input
                  required
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">شماره تماس *</label>
                <input
                  required
                  type="tel"
                  className="form-input"
                  dir="ltr"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">آدرس</label>
                <textarea
                  className="form-textarea"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">نوع مشتری</label>
                  <select
                    className="form-select"
                    value={formData.customerType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customerType: e.target.value as 'retail' | 'wholesale',
                      })
                    }
                  >
                    <option value="retail">خرد</option>
                    <option value="wholesale">عمده</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">تخفیف (٪)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="form-input"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">گرید مشتری</label>
                  <select
                    className="form-select"
                    value={formData.grade}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        grade: e.target.value as 'regular' | 'silver' | 'golden',
                        gradeMode: 'manual',
                      })
                    }
                  >
                    <option value="regular">عادی</option>
                    <option value="silver">نقره‌ای</option>
                    <option value="golden">طلایی</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">حالت گرید</label>
                  <select
                    className="form-select"
                    value={formData.gradeMode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gradeMode: e.target.value as 'auto' | 'manual',
                      })
                    }
                  >
                    <option value="auto">خودکار (طبق قوانین تنظیمات)</option>
                    <option value="manual">دستی (ثابت)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 space-y-3">
                <div>
                  <label className="form-label">پلن فروش تعریف‌شده</label>
                  <select
                    className="form-select"
                    value={formData.salesPlan}
                    onChange={(e) => setFormData({ ...formData, salesPlan: e.target.value })}
                  >
                    <option value="">بدون پلن</option>
                    {plans.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name} (
                        {p.pricingModel === 'package'
                          ? 'پکیج'
                          : p.pricingModel === 'fixed'
                            ? 'ثابت'
                            : 'درصدی'}
                        )
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    از صفحه «پلن فروش» می‌توانید پلن بسازید یا پیشنهاد سیستم را بپذیرید
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="form-label">٪ عمده دستی</label>
                    <input
                      type="number"
                      min={0}
                      className="form-input"
                      placeholder="اختیاری"
                      value={formData.planWholesalePercentage}
                      onChange={(e) =>
                        setFormData({ ...formData, planWholesalePercentage: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="form-label">٪ خرد دستی</label>
                    <input
                      type="number"
                      min={0}
                      className="form-input"
                      placeholder="اختیاری"
                      value={formData.planRetailPercentage}
                      onChange={(e) =>
                        setFormData({ ...formData, planRetailPercentage: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingCustomer(null);
                  }}
                  className="btn btn-secondary flex-1"
                >
                  انصراف
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary flex-1">
                  {submitting ? '...' : 'ذخیره'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
