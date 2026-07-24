'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Container, Section, Eyebrow, Heading, Subcopy } from '@/components/ui/Section';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { StorefrontBuy } from '@/components/home/StorefrontBuy';
import { formatPrice } from '@/lib/currency/config';
import { mediaUrl } from '@/lib/media';
import { certificates } from '@/lib/data/demo';

const reasons = [
  {
    title: 'کیفیت ممتاز',
    body: 'کنترل خلوص، رطوبت و بسته‌بندی در هر محموله عمده.',
  },
  {
    title: 'شبکه پخش سراسری',
    body: 'پوشش گسترده با برنامه‌ریزی لجستیک قابل اتکا.',
  },
  {
    title: 'قیمت شفاف عمده',
    body: 'پیشنهاد قیمت بر اساس حجم، قرارداد و شرایط بازار.',
  },
  {
    title: 'پشتیبانی اختصاصی',
    body: 'مدیر حساب برای مشتریان عمده و شبکه‌های خرده‌فروشی.',
  },
];

type ApiProduct = {
  _id: string;
  name: string;
  stock: number;
  wholesalePrice?: number;
  retailPrice?: number;
  purchasePrice?: number;
  weightPerPackage?: number;
  image?: string;
  category?: { _id: string; name: string };
  isActive?: boolean;
};

type ApiCategory = { _id: string; name: string };

export function HomePage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    stock: 0,
  });

  useEffect(() => {
    (async () => {
      try {
        const [pRes, cRes] = await Promise.all([fetch('/api/products'), fetch('/api/categories')]);
        const pData = await pRes.json();
        const cData = await cRes.json();
        const list: ApiProduct[] = Array.isArray(pData)
          ? pData.filter((p: ApiProduct) => p.isActive !== false)
          : [];
        const cats: ApiCategory[] = Array.isArray(cData) ? cData : [];
        setProducts(list);
        setCategories(cats);
        setStats({
          products: list.length,
          categories: cats.length,
          stock: list.reduce((s, p) => s + (Number(p.stock) || 0), 0),
        });
      } catch {
        /* ignore */
      }
    })();
  }, []);

  const featured = products.slice(0, 4);
  const priceOf = (p: ApiProduct) => p.wholesalePrice || p.retailPrice || p.purchasePrice || 0;

  const statCards = [
    { value: stats.products.toLocaleString('fa-IR'), label: 'محصول فعال' },
    { value: stats.categories.toLocaleString('fa-IR'), label: 'دسته‌بندی' },
    { value: stats.stock.toLocaleString('fa-IR'), label: 'موجودی (واحد)' },
    { value: 'B2B', label: 'سفارش عمده و خرد' },
  ];

  return (
    <>
      <section className="relative overflow-hidden pt-10 md:pt-16 pb-20 md:pb-28">
        <div className="absolute inset-0 grid-fade opacity-60 pointer-events-none" />
        <Container className="relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] text-[var(--fg)] mb-6">
                آریو قند
              </p>
              <h1 className="text-xl md:text-2xl text-[var(--muted)] font-medium leading-relaxed mb-8 max-w-xl">
                پلتفرم عمده‌فروشی قند و شکر — مینیمال، سریع، حرفه‌ای.
              </h1>
              <p className="text-[var(--muted)] mb-10 max-w-lg text-base md:text-lg">
                سفارش فقط با شماره موبایل. عمده از ۲ تن — یا از همین‌جا به‌عنوان مشتری عمده ثبت‌نام کنید.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="#buy" variant="accent" size="lg">
                  خرید با شماره موبایل
                </Button>
                <Button href="/products" variant="secondary" size="lg">
                  مشاهده محصولات
                </Button>
                <Button href="/wholesale" variant="ghost" size="lg">
                  ثبت‌نام عمده
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 relative"
          >
            <div className="relative h-[280px] md:h-[380px] rounded-[2rem] overflow-hidden border border-[var(--border)] bg-gradient-to-br from-amber-100 via-stone-50 to-orange-100 dark:from-stone-800 dark:via-stone-900 dark:to-amber-950">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.55),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.08),transparent_50%)]" />
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-[70%] max-w-md aspect-[4/3] rounded-3xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center gap-3">
                  <span className="text-6xl md:text-7xl font-black tracking-tighter text-[var(--fg)]/90">
                    SUGAR
                  </span>
                  <span className="text-sm text-[var(--muted)] tracking-[0.3em] uppercase">
                    Wholesale · Premium
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      <Section className="!pt-0">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {statCards.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6"
              >
                <p className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--fg)]">
                  {s.value}
                </p>
                <p className="text-sm text-[var(--muted)] mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      <StorefrontBuy />

      <Section>
        <Container>
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <Eyebrow>Featured</Eyebrow>
              <Heading>محصولات ویژه</Heading>
              <Subcopy className="mt-3">از موجودی واقعی انبار آریو.</Subcopy>
            </div>
            <Button href="/products" variant="ghost" size="sm" className="hidden sm:inline-flex">
              همه محصولات →
            </Button>
          </div>
          {featured.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">هنوز محصولی در پنل ثبت نشده.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((p, i) => {
                const img = mediaUrl(p.image);
                const price = priceOf(p);
                return (
                  <motion.article
                    key={p._id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
                  >
                    <div className="aspect-[4/3] bg-gradient-to-br from-amber-50 to-stone-100">
                      {img && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img} alt={p.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold">{p.name}</h3>
                      <p className="text-sm mt-1">{formatPrice(price)}</p>
                      <Link href="/#buy" className="text-xs text-[var(--accent)] mt-2 inline-block">
                        سفارش →
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </Container>
      </Section>

      <Section className="bg-[var(--surface-2)]/50">
        <Container>
          <Eyebrow>Categories</Eyebrow>
          <Heading className="mb-8">دسته‌بندی‌ها</Heading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {categories.length === 0 ? (
              <p className="text-sm text-[var(--muted)]">دسته‌بندی از پنل ادمین اضافه می‌شود.</p>
            ) : (
              categories.map((c, i) => (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={`/products?category=${c._id}`}
                    className="block rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-6 hover:border-[var(--accent)]/40 transition-all"
                  >
                    <p className="font-semibold text-[var(--fg)]">{c.name}</p>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Eyebrow>Our Story</Eyebrow>
              <Heading>از کارخانه تا قفسه — با دقت یک برند لوکس</Heading>
              <Subcopy className="mt-4">
                آریو قند با تمرکز بر تجربه B2B دیجیتال: سفارش شفاف، کیفیت یکنواخت، و زیرساخت ERP.
              </Subcopy>
              <div className="mt-8">
                <Button href="/about" variant="secondary">
                  داستان شرکت
                </Button>
              </div>
            </div>
            <div className="relative h-72 md:h-80 rounded-[1.75rem] border border-[var(--border)] overflow-hidden bg-gradient-to-br from-stone-200 via-amber-50 to-orange-100">
              <div className="absolute inset-8 rounded-2xl border border-white/40 bg-white/30 backdrop-blur flex items-center justify-center">
                <p className="text-center px-6 text-[var(--muted)] text-sm md:text-base leading-relaxed">
                  تأمین پایدار قند و شکر برای پخش و پذیرایی
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Eyebrow>Why Ario</Eyebrow>
          <Heading className="mb-10">چرا آریو قند؟</Heading>
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-[var(--border)] p-6 bg-[var(--surface)]"
              >
                <p className="text-xs text-[var(--accent)] font-semibold mb-2">۰{i + 1}</p>
                <h3 className="font-semibold text-lg text-[var(--fg)] mb-2">{r.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{r.body}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-[var(--surface-2)]/40">
        <Container>
          <Eyebrow>Certificates</Eyebrow>
          <Heading className="mb-8">گواهی‌ها و استانداردها</Heading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certificates.map((c) => (
              <div
                key={c.code}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center"
              >
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)] mb-2">{c.code}</p>
                <p className="font-semibold text-[var(--fg)]">{c.title}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <Heading>سوالات متداول</Heading>
              <Subcopy className="mt-3">پاسخ‌های کوتاه برای شروع همکاری عمده.</Subcopy>
            </div>
            <FaqAccordion />
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--fg)] text-[var(--bg)] px-8 py-12 md:px-12 md:py-16 overflow-hidden relative">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_20%,var(--accent),transparent_45%)]" />
            <div className="relative max-w-xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
                آماده شروع سفارش عمده هستید؟
              </h2>
              <p className="text-[var(--bg)]/70 mb-8">
                با شماره موبایل ثبت‌نام عمده کنید تا قیمت عمده برایتان فعال شود.
              </p>
              <Button href="/wholesale" variant="accent" size="lg">
                ثبت‌نام عمده
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
