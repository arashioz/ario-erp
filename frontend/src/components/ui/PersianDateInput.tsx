'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as jalaali from 'jalaali-js';
import {
  faNum,
  formatPersianDate,
  jalaaliToIso,
  MONTHS,
  toJalaaliParts,
} from '@/lib/persian-date';

const WEEK = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

/** مقدار داخلی: YYYY-MM-DD (میلادی برای API) — نمایش و انتخاب: شمسی */
export function PersianDateInput({
  value,
  onChange,
  className = '',
  placeholder = 'انتخاب تاریخ',
}: {
  value: string;
  onChange: (iso: string) => void;
  className?: string;
  placeholder?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const todayJ = useMemo(() => {
    const n = new Date();
    return jalaali.toJalaali(n.getFullYear(), n.getMonth() + 1, n.getDate());
  }, []);

  // فقط ۱۰ کاراکتر اول YYYY-MM-DD — ISO کامل را هم پشتیبانی می‌کند
  const valueDay = value ? value.slice(0, 10) : '';
  const selected = toJalaaliParts(valueDay);
  const [viewY, setViewY] = useState(selected?.jy || todayJ.jy);
  const [viewM, setViewM] = useState(selected?.jm || todayJ.jm);

  useEffect(() => {
    if (selected) {
      setViewY(selected.jy);
      setViewM(selected.jm);
    }
  }, [valueDay]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const daysInMonth = jalaali.jalaaliMonthLength(viewY, viewM);
  const firstG = jalaali.toGregorian(viewY, viewM, 1);
  const firstDate = new Date(firstG.gy, firstG.gm - 1, firstG.gd);
  const firstWeekday = (firstDate.getDay() + 1) % 7;

  const cells: Array<number | null> = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => {
    if (viewM === 1) {
      setViewM(12);
      setViewY((y) => y - 1);
    } else setViewM((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewM === 12) {
      setViewM(1);
      setViewY((y) => y + 1);
    } else setViewM((m) => m + 1);
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        className="form-input w-full text-right"
        onClick={() => setOpen((o) => !o)}
      >
        {valueDay ? (
          formatPersianDate(valueDay)
        ) : (
          <span className="text-gray-400">{placeholder}</span>
        )}
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-72 rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <button type="button" className="px-2 py-1 text-sm hover:bg-gray-100 rounded" onClick={nextMonth}>
              ‹
            </button>
            <span className="text-sm font-bold">
              {MONTHS[viewM - 1]} {faNum(viewY)}
            </span>
            <button type="button" className="px-2 py-1 text-sm hover:bg-gray-100 rounded" onClick={prevMonth}>
              ›
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-gray-500 mb-1">
            {WEEK.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (!d) return <span key={`e-${i}`} />;
              const isSel =
                selected && selected.jy === viewY && selected.jm === viewM && selected.jd === d;
              const isToday = todayJ.jy === viewY && todayJ.jm === viewM && todayJ.jd === d;
              return (
                <button
                  key={d}
                  type="button"
                  className={`h-8 rounded-lg text-sm ${
                    isSel
                      ? 'bg-blue-600 text-white'
                      : isToday
                        ? 'bg-blue-50 text-blue-800'
                        : 'hover:bg-gray-100'
                  }`}
                  onClick={() => {
                    onChange(jalaaliToIso(viewY, viewM, d));
                    setOpen(false);
                  }}
                >
                  {faNum(d)}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              className="flex-1 text-xs py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
              onClick={() => {
                onChange(jalaaliToIso(todayJ.jy, todayJ.jm, todayJ.jd));
                setOpen(false);
              }}
            >
              امروز
            </button>
            <button
              type="button"
              className="flex-1 text-xs py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
              onClick={() => {
                onChange('');
                setOpen(false);
              }}
            >
              پاک کردن
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export { formatPersianDate, faNum };
