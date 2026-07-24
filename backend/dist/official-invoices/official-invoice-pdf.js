"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildOfficialInvoicePdf = buildOfficialInvoicePdf;
const pdfkit_1 = __importDefault(require("pdfkit"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const QRCode = __importStar(require("qrcode"));
const bwipjs = __importStar(require("bwip-js"));
function fontPath() {
    const candidates = [
        path.join(process.cwd(), 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
        path.join(__dirname, '..', '..', 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
        path.join(__dirname, '..', 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
    ];
    return candidates.find((p) => fs.existsSync(p));
}
function faDate(d) {
    if (!d)
        return '—';
    try {
        return new Date(d).toLocaleDateString('fa-IR');
    }
    catch {
        return String(d);
    }
}
function money(n) {
    return Number(n || 0).toLocaleString('en-US');
}
const STATUS_FA = {
    draft: 'پیش‌نویس',
    issued: 'صادر شده',
    paid: 'پرداخت‌شده',
    pending: 'در انتظار',
    cancelled: 'لغو شده',
    returned: 'برگشتی',
    archived: 'آرشیو',
};
async function qrPng(payload) {
    try {
        return await QRCode.toBuffer(payload, { type: 'png', margin: 1, width: 120 });
    }
    catch {
        return null;
    }
}
async function barcodePng(text) {
    try {
        return await bwipjs.toBuffer({
            bcid: 'code128',
            text,
            scale: 2,
            height: 10,
            includetext: true,
            textxalign: 'center',
        });
    }
    catch {
        return null;
    }
}
async function buildOfficialInvoicePdf(invoice, company) {
    const font = fontPath();
    const qr = await qrPng(invoice.qrPayload || invoice.invoiceNumber);
    const barcode = await barcodePng(invoice.invoiceNumber);
    return new Promise((resolve, reject) => {
        const doc = new pdfkit_1.default({ size: 'A4', margin: 40, layout: 'portrait' });
        const chunks = [];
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
//# sourceMappingURL=official-invoice-pdf.js.map