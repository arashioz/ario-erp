'use client';

import { useEffect, useState } from 'react';

interface Warehouse {
  _id: string;
  name: string;
  address?: string;
  manager?: string;
  phone?: string;
  isActive: boolean;
}

export default function WarehousesPage() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    manager: '',
    phone: '',
  });

  const fetchWarehouses = async () => {
    try {
      const res = await fetch('/api/warehouses');
      const data = await res.json();
      setWarehouses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const url = editingWarehouse ? `/api/warehouses/${editingWarehouse._id}` : '/api/warehouses';
      const method = editingWarehouse ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowModal(false);
        setEditingWarehouse(null);
        setFormData({ name: '', address: '', manager: '', phone: '' });
        fetchWarehouses();
      } else {
        const error = await res.json();
        alert(error.message || 'خطا در ذخیره انبار');
      }
    } catch (error) {
      console.error('خطا:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (warehouse: Warehouse) => {
    setEditingWarehouse(warehouse);
    setFormData({
      name: warehouse.name,
      address: warehouse.address || '',
      manager: warehouse.manager || '',
      phone: warehouse.phone || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('آیا از حذف این انبار اطمینان دارید؟')) return;

    try {
      const res = await fetch(`/api/warehouses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchWarehouses();
      }
    } catch (error) {
      console.error('خطا:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">مدیریت انبارها</h2>
          <p className="text-gray-500 text-sm mt-1">مدیریت انبارهای سیستم</p>
        </div>
        <button
          onClick={() => {
            setEditingWarehouse(null);
            setFormData({ name: '', address: '', manager: '', phone: '' });
            setShowModal(true);
          }}
          className="btn btn-primary gap-2"
        >
          <span>+</span>
          افزودن انبار
        </button>
      </div>

      {/* Warehouses Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      ) : warehouses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
          <div className="text-7xl mb-4">🏭</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">هنوز انباری اضافه نشده</h3>
          <p className="text-gray-500 mb-6">برای شروع اولین انبار را اضافه کنید</p>
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary"
          >
            + افزودن انبار
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {warehouses.map((warehouse) => (
            <div
              key={warehouse._id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all group"
            >
              <div className="h-3 bg-gradient-to-l from-indigo-500 to-purple-500"></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">
                      🏭
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">{warehouse.name}</h3>
                    </div>
                  </div>
                  <span className={`badge ${warehouse.isActive ? 'badge-success' : 'badge-danger'}`}>
                    {warehouse.isActive ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  {warehouse.manager && (
                    <div className="flex items-center gap-3 text-gray-600">
                      <span className="text-gray-400">👤</span>
                      <span>{warehouse.manager}</span>
                    </div>
                  )}
                  {warehouse.phone && (
                    <div className="flex items-center gap-3 text-gray-600">
                      <span className="text-gray-400">📞</span>
                      <span dir="ltr">{warehouse.phone}</span>
                    </div>
                  )}
                  {warehouse.address && (
                    <div className="flex items-start gap-3 text-gray-600">
                      <span className="text-gray-400">📍</span>
                      <span>{warehouse.address}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-5 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(warehouse)}
                    className="flex-1 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
                  >
                    ویرایش
                  </button>
                  <button
                    onClick={() => handleDelete(warehouse._id)}
                    className="flex-1 py-2 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
                  >
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Warehouse Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">
                {editingWarehouse ? 'ویرایش انبار' : 'افزودن انبار جدید'}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="form-label">نام انبار <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="مثلاً: انبار مرکزی"
                />
              </div>
              <div>
                <label className="form-label">مدیر انبار</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.manager}
                  onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                  placeholder="نام مدیر انبار"
                />
              </div>
              <div>
                <label className="form-label">شماره تماس</label>
                <input
                  type="tel"
                  className="form-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0912..."
                  dir="ltr"
                />
              </div>
              <div>
                <label className="form-label">آدرس</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="آدرس انبار..."
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingWarehouse(null);
                    setFormData({ name: '', address: '', manager: '', phone: '' });
                  }}
                  className="btn btn-secondary flex-1"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary flex-1"
                >
                  {submitting ? 'در حال ذخیره...' : editingWarehouse ? 'ویرایش' : 'افزودن'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
