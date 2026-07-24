import { customerOrders } from '@/lib/data/demo';
import { formatPrice } from '@/lib/currency/config';

export default function AccountOrdersPage() {
  return (
    <div className="max-w-5xl space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">سفارش‌ها</h1>
      <div className="rounded-2xl border border-[var(--border)] overflow-hidden bg-[var(--surface)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-[var(--muted)]">
              <th className="text-right font-medium px-4 py-3">کد</th>
              <th className="text-right font-medium px-4 py-3">تاریخ</th>
              <th className="text-right font-medium px-4 py-3">اقلام</th>
              <th className="text-right font-medium px-4 py-3">مبلغ</th>
              <th className="text-right font-medium px-4 py-3">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            {customerOrders.map((o) => (
              <tr key={o.id} className="border-b border-[var(--border)] last:border-0">
                <td className="px-4 py-3 font-medium">{o.id}</td>
                <td className="px-4 py-3">{o.date}</td>
                <td className="px-4 py-3">{o.items}</td>
                <td className="px-4 py-3">{formatPrice(o.total)}</td>
                <td className="px-4 py-3">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
