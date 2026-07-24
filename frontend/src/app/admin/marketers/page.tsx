'use client';

import { useEffect, useState } from 'react';

interface Marketer {
  _id: string;
  name: string;
  phone: string;
  isActive: boolean;
  monthlyRevenueTarget?: number;
}

interface MarketerStat {
  _id: string;
  name?: string;
  phone?: string;
  totalSales: number;
  invoiceCount: number;
  monthlySales: number;
}

export default function MarketersPage() {
  const [marketers, setMarketers] = useState<Marketer[]>([]);
  const [stats, setStats] = useState<{
    monthlySales: number;
    yearlySales: number;
    marketers: MarketerStat[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingMarketer, setEditingMarketer] = useState<Marketer | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    monthlyRevenueTarget: '',
  });

  const fetchAll = async () => {
    try {
      const [mRes, sRes] = await Promise.all([
        fetch('/api/marketers'),
        fetch('/api/stats/marketers'),
      ]);
      const data = await mRes.json();
      setMarketers(Array.isArray(data) ? data : []);
      const sData = await sRes.json();
      if (!sData.message) setStats(sData);
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const url = editingMarketer ? `/api/marketers/${editingMarketer._id}` : '/api/marketers';
      const method = editingMarketer ? 'PATCH' : 'POST';

      const body: Record<string, string | number> = {
        name: formData.name,
        phone: formData.phone,
      };
      if (formData.password) {
        body.password = formData.password;
      }
      if (formData.monthlyRevenueTarget !== '') {
        body.monthlyRevenueTarget = Number(formData.monthlyRevenueTarget) || 0;
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setShowModal(false);
        setEditingMarketer(null);
        setFormData({ name: '', phone: '', password: '', monthlyRevenueTarget: '' });
        fetchAll();
      } else {
        const error = await res.json();
        alert(error.message || error.error || 'خطا در ذخیره بازاریاب');
      }
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (marketer: Marketer) => {
    setEditingMarketer(marketer);
    setFormData({
      name: marketer.name,
      phone: marketer.phone,
      password: '',
      monthlyRevenueTarget: marketer.monthlyRevenueTarget?.toString() || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('آیا از حذف این بازاریاب اطمینان دارید؟')) return;
    const res = await fetch(`/api/marketers/${id}`, { method: 'DELETE' });
    if (res.ok) fetchAll();
  };

  const handleToggleStatus = async (marketer: Marketer) => {
    const res = await fetch(`/api/marketers/${marketer._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !marketer.isActive }),
    });
    if (res.ok) fetchAll();
  };

  const getStat = (id: string) => stats?.marketers?.find((s) => s._id === id);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">بازاریابان</h2>
          <p className="text-gray-500 text-sm mt-1">
            تعریف بازاریاب، رمز ورود، و رصد فروش · ورود از /marketer/login · فاکتور روی نقشه در پنل
            بازاریاب
          </p>
        </div>
        <button
          onClick={() => {
            setEditingMarketer(null);
            setFormData({ name: '', phone: '', password: '', monthlyRevenueTarget: '' });
            setShowModal(true);
          }}
          className="btn btn-primary gap-2"
        >
          <span>+</span>
          افزودن بازاریاب
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border p-5 shadow-sm">
            <p className="text-sm text-gray-500">فروش ماهانه بازاریابان</p>
            <p className="text-2xl font-bold text-amber-700">
              {stats.monthlySales.toLocaleString('fa-IR')} تومان
            </p>
          </div>
          <div className="bg-white rounded-2xl border p-5 shadow-sm">
            <p className="text-sm text-gray-500">فروش سالانه بازاریابان</p>
            <p className="text-2xl font-bold text-blue-700">
              {stats.yearlySales.toLocaleString('fa-IR')} تومان
            </p>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header flex justify-between">
          <h3 className="font-bold text-gray-800">لیست بازاریابان</h3>
          <span className="text-sm text-gray-500">{marketers.length} نفر</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">نام</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">تماس</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">فروش ماه</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">تارگت ماه</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">کل فروش</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">وضعیت</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {marketers.map((m) => {
                const st = getStat(m._id);
                return (
                  <tr key={m._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{m.name}</td>
                    <td className="px-6 py-4 font-mono" dir="ltr">
                      {m.phone}
                    </td>
                    <td className="px-6 py-4 text-amber-700 font-medium">
                      {(st?.monthlySales || 0).toLocaleString('fa-IR')} ت
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {(m.monthlyRevenueTarget || 0) > 0
                        ? `${(m.monthlyRevenueTarget || 0).toLocaleString('fa-IR')} ت`
                        : '—'}
                    </td>
                    <td className="px-6 py-4">
                      {(st?.totalSales || 0).toLocaleString('fa-IR')} ت
                      <span className="text-xs text-gray-400 mr-1">
                        ({(st?.invoiceCount || 0).toLocaleString('fa-IR')} فاکتور)
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleStatus(m)}
                        className={`badge ${m.isActive ? 'badge-success' : 'badge-danger'}`}
                      >
                        {m.isActive ? 'فعال' : 'غیرفعال'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(m)}
                          className="px-3 py-1.5 text-sm bg-blue-50 text-blue-600 rounded-lg"
                        >
                          ویرایش
                        </button>
                        <button
                          onClick={() => handleDelete(m._id)}
                          className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg"
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!loading && marketers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                    بازاریابی اضافه نشده
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold">
                {editingMarketer ? 'ویرایش بازاریاب' : 'افزودن بازاریاب'}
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
                  className="form-input"
                  dir="ltr"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">
                  رمز عبور {editingMarketer ? '(خالی = بدون تغییر)' : '*'}
                </label>
                <input
                  type="password"
                  required={!editingMarketer}
                  className="form-input"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">تارگت فروش ماهانه (تومان)</label>
                <input
                  type="number"
                  min={0}
                  className="form-input"
                  value={formData.monthlyRevenueTarget}
                  onChange={(e) =>
                    setFormData({ ...formData, monthlyRevenueTarget: e.target.value })
                  }
                  placeholder="مثلاً ۵۰۰۰۰۰۰۰"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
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
