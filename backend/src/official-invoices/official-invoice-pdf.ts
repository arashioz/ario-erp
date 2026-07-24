import PDFDocument from 'pdfkit';
import * as path from 'path';
import * as fs from 'fs';
import * as QRCode from 'qrcode';
import * as bwipjs from 'bwip-js';

type CompanyLike = {
  name?: string;
  nationalId?: string;
  economicCode?: string;
  postalCode?: string;
  address?: string;
  phone?: string;
  logoUrl?: string;
  stampNote?: string;
};

type InvoiceLike = {
  invoiceNumber: string;
  sequentialNumber: number;
  fiscalYear: string;
  invoiceDate: Date | string;
  dueDate?: Date | string;
  status: string;
  customerName: string;
  customerNationalId?: string;
  customerEconomicCode?: string;
  customerPostalCode?: string;
  customerAddress?: string;
  customerPhone?: string;
  companyName?: string;
  companyNationalId?: string;
  companyEconomicCode?: string;
  companyPostalCode?: string;
  companyAddress?: string;
  companyPhone?: string;
  items: Array<{
    productName: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    discount: number;
    vatAmount: number;
    taxAmount: number;
    lineTotal: number;
  }>;
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  vatTotal: number;
  shippingCost: number;
  finalAmount: number;
  currency: string;
  notes?: string;
  qrPayload?: string;
};

function fontPath() {
  const candidates = [
    path.join(process.cwd(), 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
    path.join(__dirname, '..', '..', 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
    path.join(__dirname, '..', 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function faDate(d?: Date | string) {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleDateString('fa-IR');
  } catch {
    return String(d);
  }
}

function money(n: number) {
  return Number(n || 0).toLocaleString('en-US');
}

const STATUS_FA: Record<string, string> = {
  draft: 'پیش‌نویس',
  issued: 'صادر شده',
  paid: 'پرداخت‌شده',
  pending: 'در انتظار',
  cancelled: 'لغو شده',
  returned: 'برگشتی',
  archived: 'آرشیو',
};

async function qrPng(payload: string): Promise<Buffer | null> {
  try {
    return await QRCode.toBuffer(payload, { type: 'png', margin: 1, width: 120 });
  } catch {
    return null;
  }
}

async function barcodePng(text: string): Promise<Buffer | null> {
  try {
    return await bwipjs.toBuffer({
      bcid: 'code128',
      text,
      scale: 2,
      height: 10,
      includetext: true,
      textxalign: 'center',
    });
  } catch {
    return null;
  }
}

export async function buildOfficialInvoicePdf(
  invoice: InvoiceLike,
  company: CompanyLike,
): Promise<Buffer> {
  const font = fontPath();
  const qr = await qrPng(invoice.qrPayload || invoice.invoiceNumber);
  const barcode = await barcodePng(invoice.invoiceNumber);

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 40, layout: 'portrait' });
    const chunks: Buffer[] = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    if (font) {
      doc.registerFont('Vazir', font);
      doc.font('Vazir');
    }

    const pageW = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const companyName = invoice.companyName || company.name || 'آریو قند';

    doc.fontSize(18).fillColor('#111').text('فاکتور رسمی فروش', { align: 'right', width: pageW });
    doc.fontSize(14).text(companyName, { align: 'right', width: pageW });
    doc.moveDown(0.3);
    doc.fontSize(9).fillColor('#444');
    doc.text(`شناسه ملی: ${invoice.companyNationalId || company.nationalId || '—'}`, {
      align: 'right',
      width: pageW,
    });
    doc.text(`کد اقتصادی: ${invoice.companyEconomicCode || company.economicCode || '—'}`, {
      align: 'right',
      width: pageW,
    });
    doc.text(`آدرس: ${invoice.companyAddress || company.address || '—'}`, {
      align: 'right',
      width: pageW,
    });
    doc.text(`تلفن: ${invoice.companyPhone || company.phone || '—'}`, {
      align: 'right',
      width: pageW,
    });

    doc.moveDown(0.6);
    doc.fillColor('#000').fontSize(11);
    doc.text(`شماره: ${invoice.invoiceNumber}`, { align: 'right', width: pageW });
    doc.text(`ردیف سال مالی: ${invoice.sequentialNumber} / ${invoice.fiscalYear}`, {
      align: 'right',
      width: pageW,
    });
    doc.text(`تاریخ: ${faDate(invoice.invoiceDate)}`, { align: 'right', width: pageW });
    doc.text(`سررسید: ${faDate(invoice.dueDate)}`, { align: 'right', width: pageW });
    doc.text(`وضعیت: ${STATUS_FA[invoice.status] || invoice.status}`, {
      align: 'right',
      width: pageW,
    });

    doc.moveDown(0.6);
    doc.fontSize(12).text('خریدار', { align: 'right', width: pageW });
    doc.fontSize(9).fillColor('#333');
    doc.text(`نام: ${invoice.customerName}`, { align: 'right', width: pageW });
    doc.text(`شناسه/کد ملی: ${invoice.customerNationalId || '—'}`, { align: 'right', width: pageW });
    doc.text(`کد اقتصادی: ${invoice.customerEconomicCode || '—'}`, { align: 'right', width: pageW });
    doc.text(`کد پستی: ${invoice.customerPostalCode || '—'}`, { align: 'right', width: pageW });
    doc.text(`آدرس: ${invoice.customerAddress || '—'}`, { align: 'right', width: pageW });
    doc.text(`تلفن: ${invoice.customerPhone || '—'}`, { align: 'right', width: pageW });

    doc.moveDown(0.5);
    doc.fillColor('#000').fontSize(10).text('اقلام', { align: 'right', width: pageW });
    doc.moveDown(0.2);
    doc.fontSize(8).fillColor('#222');

    invoice.items.forEach((item, idx) => {
      const line = `${idx + 1}. ${item.productName} | ${item.quantity} ${item.unit} × ${money(item.unitPrice)} | تخفیف ${money(item.discount)} | VAT ${money(item.vatAmount)} | جمع ${money(item.lineTotal)}`;
      doc.text(line, { align: 'right', width: pageW });
    });

    doc.moveDown(0.6);
    doc.fontSize(10).fillColor('#000');
    doc.text(`جمع جزء: ${money(invoice.subtotal)}`, { align: 'right', width: pageW });
    doc.text(`تخفیف: ${money(invoice.discountTotal)}`, { align: 'right', width: pageW });
    doc.text(`مالیات: ${money(invoice.taxTotal)}`, { align: 'right', width: pageW });
    doc.text(`ارزش افزوده: ${money(invoice.vatTotal)}`, { align: 'right', width: pageW });
    doc.text(`هزینه ارسال: ${money(invoice.shippingCost)}`, { align: 'right', width: pageW });
    doc.fontSize(12).text(`مبلغ نهایی (${invoice.currency}): ${money(invoice.finalAmount)}`, {
      align: 'right',
      width: pageW,
    });

    if (invoice.notes) {
      doc.moveDown(0.4);
      doc.fontSize(9).fillColor('#444').text(`توضیحات: ${invoice.notes}`, {
        align: 'right',
        width: pageW,
      });
    }

    const bottomY = doc.page.height - 160;
    if (qr) {
      doc.image(qr, doc.page.margins.left, bottomY, { width: 70 });
    }
    if (barcode) {
      doc.image(barcode, doc.page.margins.left + 90, bottomY + 10, { width: 160 });
    }

    doc.fontSize(8).fillColor('#666');
    doc.text('محل امضای دیجیتال / مهر شرکت', doc.page.width - 200, bottomY, {
      width: 160,
      align: 'center',
    });
    doc.rect(doc.page.width - 200, bottomY + 20, 160, 60).stroke('#999');
    if (company.stampNote) {
      doc.text(company.stampNote, doc.page.width - 200, bottomY + 85, {
        width: 160,
        align: 'center',
      });
    }

    doc.end();
  });
}
