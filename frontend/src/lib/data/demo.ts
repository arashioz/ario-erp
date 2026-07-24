export type ProductCategory = "cube" | "loaf" | "powder" | "industrial" | "retail";

export interface DemoProduct {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  weight: string;
  packaging: string;
  sizes: string[];
  purity: string;
  moisture: string;
  origin: string;
  featured: boolean;
  imageGradient: string;
  priceFrom: number;
  inStock: boolean;
}

export const categoryLabels: Record<ProductCategory, string> = {
  cube: "قند حبه",
  loaf: "قند کله",
  powder: "شکر پودری",
  industrial: "صنعتی",
  retail: "سوپرمارکتی",
};

export const products: DemoProduct[] = [
  {
    id: "1",
    slug: "sugar-loaf-1kg",
    name: "قند کله ممتاز ۱ کیلویی",
    nameEn: "Premium Loaf Sugar 1kg",
    category: "loaf",
    shortDescription: "قند کله کریستالی با شفافیت بالا برای عمده‌فروشی",
    description:
      "قند کله ممتاز آریو با خلوص بالا و دانه‌بندی یکنواخت، مناسب هتل‌ها، رستوران‌ها و شبکه‌های پخش. بسته‌بندی مقاوم برای حمل سراسری.",
    weight: "۱ کیلوگرم",
    packaging: "بسته‌بندی نایلونی چندلایه + کارتن ۱۲ عددی",
    sizes: ["۵۰۰ گرم", "۱ کیلو", "۲ کیلو"],
    purity: "۹۹.۸٪",
    moisture: "< ۰.۰۵٪",
    origin: "ایران",
    featured: true,
    imageGradient: "from-amber-100 via-stone-50 to-amber-200",
    priceFrom: 68000,
    inStock: true,
  },
  {
    id: "2",
    slug: "cube-sugar-900g",
    name: "قند حبه ۹۰۰ گرمی",
    nameEn: "Cube Sugar 900g",
    category: "cube",
    shortDescription: "حبه‌های یکدست برای سرو میهمان و کافه",
    description:
      "قند حبه با فرم منظم و حل‌شوندگی سریع. ایده‌آل برای هتل، کافه و پکیج‌های پذیرایی سازمانی.",
    weight: "۹۰۰ گرم",
    packaging: "جعبه مقوایی با پوشش ضد رطوبت",
    sizes: ["۵۰۰ گرم", "۹۰۰ گرم", "۱.۵ کیلو"],
    purity: "۹۹.۷٪",
    moisture: "< ۰.۰۶٪",
    origin: "ایران",
    featured: true,
    imageGradient: "from-stone-100 via-white to-amber-100",
    priceFrom: 72000,
    inStock: true,
  },
  {
    id: "3",
    slug: "bulk-sugar-50kg",
    name: "شکر فله ۵۰ کیلویی",
    nameEn: "Bulk Sugar 50kg",
    category: "industrial",
    shortDescription: "شکر صنعتی برای کارخانجات و تولیدکنندگان",
    description:
      "شکر فله با استاندارد صنعتی، مناسب خطوط تولید شیرینی، نوشیدنی و کنسرو. تحویل عمده با برنامه‌ریزی لجستیک.",
    weight: "۵۰ کیلوگرم",
    packaging: "کیسه پلی‌پروپیلن مقاوم",
    sizes: ["۲۵ کیلو", "۵۰ کیلو"],
    purity: "۹۹.۶٪",
    moisture: "< ۰.۰۸٪",
    origin: "ایران",
    featured: true,
    imageGradient: "from-amber-200 via-amber-50 to-stone-200",
    priceFrom: 1850000,
    inStock: true,
  },
  {
    id: "4",
    slug: "powdered-sugar-5kg",
    name: "شکر پودری ۵ کیلویی",
    nameEn: "Powdered Sugar 5kg",
    category: "powder",
    shortDescription: "پودر میکرونیزه برای قنادی و کیک",
    description: "شکر پودری نرم و یکدست با جریان‌پذیری بالا برای قنادی‌های حرفه‌ای.",
    weight: "۵ کیلوگرم",
    packaging: "کیسه لمینت ضد رطوبت",
    sizes: ["۱ کیلو", "۵ کیلو", "۱۰ کیلو"],
    purity: "۹۹.۵٪",
    moisture: "< ۰.۱٪",
    origin: "ایران",
    featured: false,
    imageGradient: "from-white via-stone-50 to-amber-50",
    priceFrom: 295000,
    inStock: true,
  },
  {
    id: "5",
    slug: "retail-cube-pack",
    name: "بسته سوپرمارکتی حبه",
    nameEn: "Retail Cube Pack",
    category: "retail",
    shortDescription: "بسته‌بندی شلف‌پسند برای خرده‌فروشی",
    description: "طراحی قفسه با بارکد و لیبل فارسی/انگلیسی برای فروشگاه‌های زنجیره‌ای.",
    weight: "۷۰۰ گرم",
    packaging: "جعبه ویترینی",
    sizes: ["۴۰۰ گرم", "۷۰۰ گرم"],
    purity: "۹۹.۷٪",
    moisture: "< ۰.۰۶٪",
    origin: "ایران",
    featured: true,
    imageGradient: "from-amber-50 via-orange-50 to-stone-100",
    priceFrom: 54000,
    inStock: true,
  },
  {
    id: "6",
    slug: "loaf-family-2kg",
    name: "قند کله خانوادگی ۲ کیلویی",
    nameEn: "Family Loaf 2kg",
    category: "loaf",
    shortDescription: "سایز خانوادگی با ماندگاری بالا",
    description: "قند کله سایز بزرگ برای مصرف خانگی و فروشگاه‌های محلی.",
    weight: "۲ کیلوگرم",
    packaging: "نایلون ضخیم + لیبل",
    sizes: ["۱ کیلو", "۲ کیلو"],
    purity: "۹۹.۸٪",
    moisture: "< ۰.۰۵٪",
    origin: "ایران",
    featured: false,
    imageGradient: "from-stone-200 via-amber-100 to-white",
    priceFrom: 125000,
    inStock: true,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3) {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return products.filter((p) => p.slug !== slug && p.category === current.category).slice(0, limit)
    .concat(products.filter((p) => p.slug !== slug).slice(0, limit))
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, limit);
}

export const stats = [
  { label: "سال تجربه", value: "۱۸+" },
  { label: "شهر تحت پوشش", value: "۱۳۰+" },
  { label: "شریک تجاری", value: "۲٬۴۰۰+" },
  { label: "تن توزیع سالانه", value: "۴۵٬۰۰۰+" },
];

export const faqs = [
  {
    q: "حداقل سفارش عمده چقدر است؟",
    a: "برای عمده معمولاً از یک پالت شروع می‌شود. برای سوپرمارکتی می‌توانید با حجم کمتر شروع کنید.",
  },
  {
    q: "به همه شهرها ارسال دارید؟",
    a: "بله. شبکه پخش آریو امکان ارسال به سراسر ایران را دارد؛ زمان تحویل بسته به شهر متفاوت است.",
  },
  {
    q: "قیمت‌ها چگونه اعلام می‌شود؟",
    a: "با توجه به نوسان بازار، قیمت نهایی پس از ثبت درخواست عمده و تأیید حجم اعلام می‌گردد.",
  },
  {
    q: "آیا گواهی کیفیت دارید؟",
    a: "محصولات با استانداردهای ملی و کنترل کیفیت داخلی عرضه می‌شوند. مدارک در بخش گواهی‌ها قابل مشاهده است.",
  },
];

export const certificates = [
  { title: "استاندارد ملی ایران", code: "ISIRI" },
  { title: "بهداشت و ایمنی غذایی", code: "HACCP" },
  { title: "کنترل کیفیت داخلی", code: "Ario QC" },
  { title: "بسته‌بندی صادراتی", code: "EXP-PACK" },
];

export const customerOrders = [
  { id: "ORD-1042", date: "1404/04/12", status: "تحویل شده", total: 12800000, items: 3 },
  { id: "ORD-1038", date: "1404/04/02", status: "در مسیر", total: 5400000, items: 2 },
  { id: "ORD-1021", date: "1404/03/18", status: "در انتظار", total: 21000000, items: 5 },
];

export const customerInvoices = [
  { id: "INV-8801", date: "1404/04/12", amount: 12800000, status: "پرداخت شده" },
  { id: "INV-8790", date: "1404/04/02", amount: 5400000, status: "در انتظار" },
  { id: "INV-8712", date: "1404/03/18", amount: 21000000, status: "پرداخت شده" },
];

export const adminStats = [
  { label: "فروش ماه", value: "۴.۲ میلیارد", change: "+۱۲٪" },
  { label: "سفارش‌ها", value: "۱۸۶", change: "+۸٪" },
  { label: "مشتریان فعال", value: "۹۴۲", change: "+۵٪" },
  { label: "نرخ تحقق تارگت", value: "۷۸٪", change: "+۳٪" },
];

export const adminOrders = [
  { id: "WEB-9021", customer: "هایپرمی تهران", city: "تهران", amount: 42000000, status: "جدید" },
  { id: "WEB-9018", customer: "قنادی گلستان", city: "اصفهان", amount: 8600000, status: "تأیید شده" },
  { id: "WEB-9012", customer: "پخش البرز", city: "کرج", amount: 67500000, status: "ارسال شده" },
  { id: "WEB-9004", customer: "کافه نویر", city: "شیراز", amount: 3200000, status: "تحویل" },
];

export const chartSeries = [
  { month: "دی", value: 62 },
  { month: "بهمن", value: 74 },
  { month: "اسفند", value: 68 },
  { month: "فروردین", value: 81 },
  { month: "اردیبهشت", value: 90 },
  { month: "خرداد", value: 86 },
];
