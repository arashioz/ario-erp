'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useMarketerAuth } from '@/context/MarketerAuthContext';
import { mediaUrl, formatMoney } from '@/lib/media';
import { suggestSaleTier, type SaleType } from '@/lib/sale-tier';
import type { Map as LeafletMap, Marker as LeafletMarker } from 'leaflet';
import { Minus, Plus, ShoppingCart, Search, MapPin } from 'lucide-react';

type Product = {
  _id: string;
  name: string;
  image?: string;
  stock: number;
  wholesalePrice?: number;
  retailPrice?: number;
  supermarketPrice?: number;
  purchasePrice: number;
  weightPerPackage?: number;
  unit?: string;
  category?: { name?: string } | string;
};

type Plan = {
  _id: string;
  name: string;
  discountPercent?: number;
  wholesalePercentage?: number;
  retailPercentage?: number;
  pricingModel?: string;
};

const TYPE_LABEL: Record<SaleType, string> = {
  wholesale: 'عمده',
  supermarket: 'سوپرمارکت',
  retail: 'خرد',
};

function unitPrice(p: Product, type: SaleType, discountPct = 0) {
  let base =
    type === 'wholesale'
      ? p.wholesalePrice || p.purchasePrice
      : type === 'supermarket'
        ? p.supermarketPrice || p.retailPrice || p.wholesalePrice || p.purchasePrice
        : p.retailPrice || p.supermarketPrice || p.purchasePrice;
  base = Number(base) || 0;
  if (discountPct > 0) base = Math.round(base * (1 - discountPct / 100));
  return base;
}

async function reverseGeocode(lat: number, lng: number) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=fa`,
    { headers: { Accept: 'application/json' } },
  );
  const data = await res.json();
  return data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}

export default function MarketerInvoiceInner() {
  const { marketer } = useMarketerAuth();
  const searchParams = useSearchParams();
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<LeafletMarker | null>(null);
  const LRef = useRef<typeof import('leaflet').default | null>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  const [mapReady, setMapReady] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState('');
  const [geoLoading, setGeoLoading] = useState(false);
  const [productQuery, setProductQuery] = useState('');
  const [showCartOnly, setShowCartOnly] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    saleType: 'wholesale' as SaleType,
    notes: '',
    salesPlan: '',
    discountPercent: '',
  });
  const [qty, setQty] = useState<Record<string, string>>({});
  const [saleTypeLocked, setSaleTypeLocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ number: string; total: number } | null>(null);
  const [savedCarts, setSavedCarts] = useState<
    Array<{
      _id: string;
      customerPhone?: string;
      customerName?: string;
      items: Array<{ productId: string; productName: string; quantity: number }>;
      totalAmount: number;
      status: string;
      lastActivityAt: string;
      saleType?: string;
    }>
  >([]);

  useEffect(() => {
    const pid = searchParams.get('product');
    if (pid) setQty((q) => ({ ...q, [pid]: q[pid] || '1' }));
  }, [searchParams]);

  useEffect(() => {
    Promise.all([fetch('/api/products'), fetch('/api/sales-plans?active=true')]).then(
      async ([pRes, sRes]) => {
        const p = await pRes.json();
        const s = await sRes.json();
        setProducts(Array.isArray(p) ? p : []);
        setPlans(Array.isArray(s) ? s : []);
      },
    );
  }, []);

  const discountPct = useMemo(() => {
    const fromForm = Number(form.discountPercent) || 0;
    const plan = plans.find((x) => x._id === form.salesPlan);
    return fromForm || Number(plan?.discountPercent) || 0;
  }, [form.discountPercent, form.salesPlan, plans]);

  const setQtyFor = (id: string, value: number | string) => {
    setSaleTypeLocked(false);
    const n = typeof value === 'number' ? value : Number(value);
    if (!n || n <= 0) {
      setQty((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      return;
    }
    setQty((prev) => ({ ...prev, [id]: String(n) }));
  };

  const bump = (id: string, delta: number) => {
    const cur = Number(qty[id]) || 0;
    setQtyFor(id, Math.max(0, cur + delta));
  };

  const lines = useMemo(() => {
    return products
      .filter((p) => Number(qty[p._id]) > 0)
      .map((p) => {
        const quantity = Number(qty[p._id]);
        const price = unitPrice(p, form.saleType, discountPct);
        return { product: p, quantity, unitPrice: price, lineTotal: quantity * price };
      });
  }, [products, qty, form.saleType, discountPct]);

  const invoiceTotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const cartCount = lines.reduce((s, l) => s + l.quantity, 0);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (showCartOnly) list = list.filter((p) => Number(qty[p._id]) > 0);
    const q = productQuery.trim();
    if (!q) return list;
    return list.filter((p) => p.name.includes(q));
  }, [products, productQuery, showCartOnly, qty]);

  const tier = useMemo(() => {
    let totalKg = 0;
    let totalPackages = 0;
    for (const l of lines) {
      const wpp = Number(l.product.weightPerPackage) || 0;
      totalPackages += l.quantity;
      if (wpp > 0) totalKg += l.quantity * wpp;
    }
    return suggestSaleTier(totalKg, totalPackages);
  }, [lines]);

  useEffect(() => {
    if (saleTypeLocked || tier.band === 'unknown') return;
    if (tier.recommended !== form.saleType) {
      setForm((f) => ({ ...f, saleType: tier.recommended }));
    }
  }, [tier.recommended, tier.band, saleTypeLocked, form.saleType]);

  const loadSavedCarts = useCallback(async (phone: string) => {
    if (!marketer?._id || phone.trim().length < 10) {
      setSavedCarts([]);
      return;
    }
    const qs = new URLSearchParams({
      marketerId: marketer._id,
      customerPhone: phone.trim(),
    });
    const res = await fetch(`/api/marketer-carts?${qs}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : [];
    setSavedCarts(
      list.filter((c: { status: string }) => c.status === 'abandoned' || c.status === 'active'),
    );
  }, [marketer?._id]);

  useEffect(() => {
    const phone = form.phone.trim();
    const t = setTimeout(() => loadSavedCarts(phone), 400);
    return () => clearTimeout(t);
  }, [form.phone, loadSavedCarts]);

  /** ذخیره خودکار سبد */
  useEffect(() => {
    if (!marketer?._id) return;
    const phone = form.phone.trim();
    if (phone.length < 10 && lines.length === 0) return;

    const t = setTimeout(() => {
      fetch('/api/marketer-carts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          marketerId: marketer._id,
          customerPhone: phone || undefined,
          customerName: form.name.trim() || undefined,
          saleType: form.saleType,
          items: lines.map((l) => ({
            productId: l.product._id,
            productName: l.product.name,
            quantity: l.quantity,
            unitPrice: l.unitPrice,
            image: l.product.image,
          })),
          totalAmount: invoiceTotal,
          notes: form.notes,
          address,
          coords: coords || undefined,
          salesPlan: form.salesPlan || undefined,
          discountPercent: discountPct,
        }),
      }).catch(() => undefined);
    }, 1200);

    return () => clearTimeout(t);
  }, [
    marketer?._id,
    form.phone,
    form.name,
    form.saleType,
    form.notes,
    form.salesPlan,
    qty,
    lines,
    invoiceTotal,
    address,
    coords,
    discountPct,
  ]);

  const restoreCart = (cart: (typeof savedCarts)[0]) => {
    const next: Record<string, string> = {};
    for (const it of cart.items || []) {
      next[String(it.productId)] = String(it.quantity);
    }
    setQty(next);
    if (cart.customerName) setForm((f) => ({ ...f, name: cart.customerName || f.name }));
    if (cart.saleType) setForm((f) => ({ ...f, saleType: cart.saleType as SaleType }));
    setShowCartOnly(true);
    cartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const placeMarker = useCallback(async (lat: number, lng: number, geocode = true) => {
    setCoords({ lat, lng });
    const L = LRef.current;
    const map = mapRef.current;
    if (L && map) {
      if (markerRef.current) markerRef.current.setLatLng([lat, lng]);
      else markerRef.current = L.marker([lat, lng]).addTo(map);
      map.panTo([lat, lng]);
    }
    if (geocode) {
      setGeoLoading(true);
      try {
        setAddress(await reverseGeocode(lat, lng));
      } catch {
        setAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
      } finally {
        setGeoLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!mapEl.current || mapRef.current) return;
      const leaflet = await import('leaflet');
      const L = leaflet.default;
      LRef.current = L;
      await import('leaflet/dist/leaflet.css');

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      if (cancelled || !mapEl.current) return;

      const map = L.map(mapEl.current, { zoomControl: true }).setView([35.6892, 51.389], 13);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OSM &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20,
      }).addTo(map);

      map.on('click', (e: { latlng: { lat: number; lng: number } }) => {
        placeMarker(e.latlng.lat, e.latlng.lng, true);
      });

      mapRef.current = map;
      setMapReady(true);

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            map.setView([latitude, longitude], 16);
            await placeMarker(latitude, longitude, true);
          },
          () => undefined,
          { enableHighAccuracy: true, timeout: 12000 },
        );
      }
    })();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, [placeMarker]);

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!marketer?._id) return alert('نشست بازاریاب یافت نشد');
    if (!form.name.trim() || !form.phone.trim()) return alert('نام و شماره الزامی است');
    if (!coords) return alert('موقعیت روی نقشه را مشخص کنید (GPS یا کلیک)');
    if (lines.length === 0) return alert('حداقل یک محصول به سبد اضافه کنید');

    setSubmitting(true);
    setDone(null);
    try {
      let customerId: string | null = null;
      const phone = form.phone.trim();
      const lookup = await fetch(`/api/customers/by-phone/${encodeURIComponent(phone)}`);
      if (lookup.ok) {
        const existing = await lookup.json();
        if (existing?._id) customerId = existing._id;
      }

      const customerBody: Record<string, unknown> = {
        name: form.name.trim(),
        phone,
        address: address.trim() || undefined,
        customerType: form.saleType === 'wholesale' ? 'wholesale' : 'retail',
        notes: `موقعیت: ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}`,
      };
      if (form.salesPlan) customerBody.salesPlan = form.salesPlan;
      if (discountPct > 0) customerBody.discountPercent = discountPct;

      if (!customerId) {
        const createRes = await fetch('/api/customers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customerBody),
        });
        const created = await createRes.json();
        if (!createRes.ok) {
          alert(created.message || created.error || 'خطا در ثبت مشتری');
          return;
        }
        customerId = created._id;
      } else {
        await fetch(`/api/customers/${customerId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customerBody),
        }).catch(() => undefined);
      }

      const invRes = await fetch('/api/sales-invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceNumber: `MKT-${Date.now()}`,
          customer: customerId,
          saleType: form.saleType,
          marketer: marketer._id,
          notes: [form.notes, address, `LatLng ${coords.lat},${coords.lng}`]
            .filter(Boolean)
            .join(' · '),
          items: lines.map((l) => ({
            productId: l.product._id,
            quantity: l.quantity,
          })),
          paymentStatus: 'unpaid',
        }),
      });
      const inv = await invRes.json();
      if (!invRes.ok) {
        alert(inv.message || inv.error || 'خطا در ثبت فاکتور');
        return;
      }
      setDone({
        number: inv.invoiceNumber || 'ثبت شد',
        total: inv.totalAmount || invoiceTotal,
      });
      setQty({});
      setShowCartOnly(false);
      await fetch('/api/marketer-carts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          marketerId: marketer._id,
          customerPhone: phone,
          status: 'converted',
        }),
      }).catch(() => undefined);
      setSavedCarts([]);
    } catch {
      alert('خطا در ثبت');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5 pb-28">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">فاکتور سبد خرید</h1>
        <p className="text-sm text-gray-500 mt-1">
          محصولات با عکس · افزودن به سبد · موقعیت مشتری روی نقشه
        </p>
      </div>

      {done && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          فاکتور <strong className="font-mono">{done.number}</strong> ثبت شد · جمع{' '}
          {done.total.toLocaleString('fa-IR')} تومان
        </div>
      )}

      {/* مشتری + نوع فروش */}
      <div className="card p-4 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="form-label">نام مشتری *</label>
            <input
              className="form-input"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="form-label">شماره موبایل *</label>
            <input
              className="form-input"
              dir="ltr"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="09xxxxxxxxx"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(['wholesale', 'supermarket', 'retail'] as SaleType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setSaleTypeLocked(true);
                setForm({ ...form, saleType: t });
              }}
              className={`py-2.5 rounded-xl text-sm font-bold transition-colors ${
                form.saleType === t
                  ? 'bg-[var(--accent)] text-white shadow-sm'
                  : 'bg-[var(--surface-2)] text-[var(--fg)]'
              }`}
            >
              {TYPE_LABEL[t]}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="form-label">پلن فروش</label>
            <select
              className="form-input"
              value={form.salesPlan}
              onChange={(e) => setForm({ ...form, salesPlan: e.target.value })}
            >
              <option value="">بدون پلن</option>
              {plans.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                  {p.discountPercent ? ` · تخفیف ${p.discountPercent}٪` : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">تخفیف ٪</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-input"
              value={form.discountPercent}
              onChange={(e) => setForm({ ...form, discountPercent: e.target.value })}
              placeholder={discountPct ? String(discountPct) : '0'}
            />
          </div>
        </div>
      </div>

      {form.phone.trim().length >= 10 && savedCarts.length > 0 && (
        <div className="card p-4 space-y-3">
          <h2 className="font-bold text-sm text-gray-800">سبدهای قبلی این مشتری</h2>
          <p className="text-xs text-gray-500">
            سبدهای رها شده یا ناتمام از همین مغازه برای {form.phone}
          </p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {savedCarts.map((cart) => (
              <div
                key={cart._id}
                className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium truncate">
                    {cart.items?.length || 0} قلم ·{' '}
                    {(cart.totalAmount || 0).toLocaleString('fa-IR')} ت
                  </p>
                  <p className="text-[11px] text-stone-500">
                    {cart.status === 'active' ? 'فعال' : 'رها شده'} ·{' '}
                    {new Date(cart.lastActivityAt).toLocaleDateString('fa-IR')}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary text-xs shrink-0"
                  onClick={() => restoreCart(cart)}
                >
                  بارگذاری
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* سبد خرید عکس‌دار */}
      <div ref={cartRef} className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <ShoppingCart size={18} />
            انتخاب محصول
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCartOnly((v) => !v)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium ${
                showCartOnly
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--surface-2)] text-[var(--muted)]'
              }`}
            >
              فقط سبد ({cartCount.toLocaleString('fa-IR')})
            </button>
          </div>
        </div>

        <div className="relative">
          <Search
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
          />
          <input
            className="form-input !pr-9"
            placeholder="جستجوی محصول…"
            value={productQuery}
            onChange={(e) => setProductQuery(e.target.value)}
          />
        </div>

        {tier.band !== 'unknown' && lines.length > 0 && (
          <div
            className={`rounded-xl border px-3 py-2 text-sm ${
              tier.band === 'wholesale'
                ? 'bg-blue-50 border-blue-200 text-blue-950'
                : tier.band === 'retail'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <p className="font-bold text-sm">قیمت «{tier.customerLabel}» · {tier.detail}</p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filteredProducts.map((p) => {
            const img = mediaUrl(p.image);
            const price = unitPrice(p, form.saleType, discountPct);
            const wpp = p.weightPerPackage || 0;
            const q = Number(qty[p._id]) || 0;
            const inCart = q > 0;
            return (
              <div
                key={p._id}
                className={`rounded-2xl border overflow-hidden bg-white shadow-sm transition-all ${
                  inCart
                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/20'
                    : 'border-stone-200'
                }`}
              >
                <button
                  type="button"
                  className="w-full aspect-square bg-stone-100 relative overflow-hidden"
                  onClick={() => bump(p._id, 1)}
                >
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-stone-300 font-black text-3xl">
                      ق
                    </div>
                  )}
                  {inCart && (
                    <span className="absolute top-2 left-2 min-w-7 h-7 px-1.5 rounded-full bg-[var(--accent)] text-white text-xs font-bold flex items-center justify-center shadow">
                      {q.toLocaleString('fa-IR')}
                    </span>
                  )}
                  {p.stock <= 0 && (
                    <span className="absolute bottom-2 right-2 text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded-md">
                      ناموجود
                    </span>
                  )}
                </button>
                <div className="p-2.5 space-y-2">
                  <div>
                    <p className="font-bold text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
                      {p.name}
                    </p>
                    <p className="text-xs text-[var(--accent)] font-semibold mt-0.5">
                      {formatMoney(price)} ت
                      {wpp > 0 && (
                        <span className="text-stone-400 font-normal">
                          {' '}
                          · کیلویی {formatMoney(Math.round(price / wpp))}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      className="h-9 w-9 rounded-xl bg-stone-100 flex items-center justify-center disabled:opacity-40"
                      disabled={q <= 0}
                      onClick={() => bump(p._id, -1)}
                      aria-label="کاهش"
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      type="number"
                      min={0}
                      className="w-12 text-center font-bold text-sm bg-transparent outline-none"
                      value={q || ''}
                      placeholder="0"
                      onChange={(e) => setQtyFor(p._id, e.target.value)}
                    />
                    <button
                      type="button"
                      className="h-9 w-9 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center"
                      onClick={() => bump(p._id, 1)}
                      aria-label="افزایش"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="card p-8 text-center text-stone-400 text-sm">
            {showCartOnly ? 'سبد خالی است — محصولی اضافه کنید' : 'محصولی پیدا نشد'}
          </div>
        )}
      </div>

      {/* نقشه */}
      <div className="card p-4 space-y-3">
        <h2 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
          <MapPin size={16} />
          موقعیت مشتری
        </h2>
        <div className="relative rounded-2xl overflow-hidden border border-[var(--border)]">
          {!mapReady && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-stone-100 text-sm text-stone-500">
              در حال بارگذاری نقشه…
            </div>
          )}
          <div ref={mapEl} className="h-[240px] w-full z-0" />
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <button
            type="button"
            className="btn btn-secondary text-xs"
            onClick={() => {
              if (!navigator.geolocation) return alert('GPS در دسترس نیست');
              navigator.geolocation.getCurrentPosition(
                (pos) => placeMarker(pos.coords.latitude, pos.coords.longitude, true),
                () => alert('دسترسی موقعیت رد شد'),
                { enableHighAccuracy: true },
              );
            }}
          >
            موقعیت فعلی من
          </button>
          {geoLoading && <span className="text-xs text-gray-400">دریافت آدرس…</span>}
          {coords && (
            <span className="text-[11px] text-gray-400" dir="ltr">
              {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
            </span>
          )}
        </div>
        <div>
          <label className="form-label">آدرس</label>
          <textarea
            className="form-input"
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="آدرس بعد از انتخاب نقطه روی نقشه پر می‌شود"
          />
        </div>
        <div>
          <label className="form-label">یادداشت</label>
          <textarea
            className="form-input"
            rows={2}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>
      </div>

      {/* خلاصه سبد */}
      {lines.length > 0 && (
        <div className="card p-4 space-y-2">
          <p className="font-bold text-sm">اقلام سبد</p>
          {lines.map((l) => (
            <div key={l.product._id} className="flex items-center gap-2 text-sm">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                {mediaUrl(l.product.image) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mediaUrl(l.product.image)!}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-300 text-xs">
                    —
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{l.product.name}</p>
                <p className="text-xs text-stone-500">
                  {l.quantity.toLocaleString('fa-IR')} × {formatMoney(l.unitPrice)}
                </p>
              </div>
              <span className="font-bold tabular-nums shrink-0">
                {l.lineTotal.toLocaleString('fa-IR')}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* نوار ثابت سبد */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md safe-pb">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[var(--muted)]">
              {cartCount > 0
                ? `${cartCount.toLocaleString('fa-IR')} قلم · ${TYPE_LABEL[form.saleType]}`
                : 'سبد خالی است'}
            </p>
            <p className="font-bold text-lg tabular-nums text-[var(--fg)]">
              {invoiceTotal.toLocaleString('fa-IR')}{' '}
              <span className="text-sm font-medium text-[var(--muted)]">تومان</span>
            </p>
          </div>
          <button
            type="button"
            disabled={submitting || lines.length === 0}
            onClick={() => submit()}
            className="btn btn-primary h-12 px-6 shrink-0 disabled:opacity-50"
          >
            {submitting ? '…' : 'ثبت فاکتور'}
          </button>
        </div>
      </div>
    </div>
  );
}
