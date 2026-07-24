import MarketingShell from '@/components/layout/MarketingShell';
import { Button } from '@/components/ui/Button';
import { Container, Section, Eyebrow, Heading, Subcopy } from '@/components/ui/Section';
import { stats } from '@/lib/data/demo';

export const metadata = {
  title: 'درباره ما | آریو قند',
};

export default function AboutPage() {
  return (
    <MarketingShell>
      <Section className="!pt-12">
        <Container>
          <Eyebrow>About</Eyebrow>
          <Heading className="max-w-2xl">برندی که عمده‌فروشی قند را دیجیتال و لوکس می‌کند</Heading>
          <Subcopy className="mt-4 mb-12">
            آریو قند با تکیه بر شبکه تأمین پایدار و تجربه محصول یکنواخت، به پخش‌کنندگان، هتل‌ها و
            فروشگاه‌های زنجیره‌ای خدمات می‌دهد. فاز ۱ این پلتفرم، ویترین و داشبوردهای دمو است —
            معماری برای ERP کامل آماده شده است.
          </Subcopy>

          <div className="relative h-64 md:h-80 rounded-[2rem] border border-[var(--border)] overflow-hidden bg-gradient-to-br from-amber-100 via-stone-100 to-orange-50 dark:from-stone-800 dark:via-stone-900 dark:to-amber-950 mb-14">
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-5xl md:text-7xl font-black tracking-tighter text-[var(--fg)]/15">
                ARIO
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-[var(--border)] p-5 bg-[var(--surface)]">
                <p className="text-2xl font-semibold">{s.value}</p>
                <p className="text-sm text-[var(--muted)] mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { t: 'ماموریت', b: 'تأمین شفاف و قابل اتکای قند و شکر برای بازار عمده ایران.' },
              { t: 'چشم‌انداز', b: 'تبدیل شدن به سیستم‌عامل تجارت قند و شکر در منطقه.' },
              { t: 'ارزش‌ها', b: 'کیفیت، سرعت، شفافیت و احترام به شریک تجاری.' },
            ].map((item) => (
              <div key={item.t} className="rounded-2xl border border-[var(--border)] p-6 bg-[var(--surface)]">
                <h3 className="font-semibold text-lg mb-2">{item.t}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.b}</p>
              </div>
            ))}
          </div>

          <Button href="/wholesale" variant="accent">
            همکاری با ما
          </Button>
        </Container>
      </Section>
    </MarketingShell>
  );
}
