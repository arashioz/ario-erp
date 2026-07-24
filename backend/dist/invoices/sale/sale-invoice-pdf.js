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
exports.buildSaleInvoicePdf = buildSaleInvoicePdf;
const pdfkit_1 = __importDefault(require("pdfkit"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
function fontPath() {
    const candidates = [
        path.join(process.cwd(), 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
        path.join(__dirname, '..', '..', '..', 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
        path.join(__dirname, '..', '..', 'assets', 'fonts', 'Vazirmatn-Regular.ttf'),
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
const PAY = {
    cash: 'نقد',
    card: 'کارت',
    pos: 'کارتخوان',
    credit: 'نسیه',
    unpaid: 'پرداخت‌نشده',
    partial: 'جزئی',
    paid: 'پرداخت‌شده',
};
async function buildSaleInvoicePdf(invoice) {
    const font = fontPath();
    return new Promise((resolve, reject) => {
        const doc = new pdfkit_1.default({
            size: 'A4',
            margin: 40,
            layout: 'portrait',
        });
        const chunks = [];
        doc.on('data', (c) => chunks.push(c));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);
        if (font) {
            doc.registerFont('Vazir', font);
            doc.font('Vazir');
        }
        const pageW = doc.page.width - doc.page.margins.left - doc.page.margins.right;
        doc.fontSize(18).text('آریو قند — فاکتور فروش', { align: 'right', width: pageW });
        doc.moveDown(0.4);
        doc.fontSize(11).fillColor('#444');
        doc.text(`شماره: ${invoice.invoiceNumber}`, { align: 'right', width: pageW });
        doc.text(`تاریخ: ${faDate(invoice.date)}`, { align: 'right', width: pageW });
        doc.text(`نوع: ${invoice.saleType === 'wholesale' ? 'عمده' : 'تکی'}`, {
            align: 'right',
            width: pageW,
        });
        doc.moveDown(0.8);
        doc.fillColor('#000').fontSize(12).text('مشتری', { align: 'right', width: pageW });
        doc.fontSize(10).fillColor('#333');
        doc.text(`نام: ${invoice.customer?.name || '—'}`, { align: 'right', width: pageW });
        doc.text(`موبایل: ${invoice.customer?.phone || '—'}`, { align: 'right', width: pageW });
        if (invoice.customer?.address) {
            doc.text(`آدرس: ${invoice.customer.address}`, { align: 'right', width: pageW });
        }
        if (invoice.marketer?.name) {
            doc.text(`بازاریاب: ${invoice.marketer.name}`, { align: 'right', width: pageW });
        }
        doc.moveDown(0.8);
        doc.fillColor('#000').fontSize(12).text('اقلام', { align: 'right', width: pageW });
        doc.moveDown(0.3);
        const cols = {
            name: { x: 40, w: 200 },
            qty: { x: 250, w: 50 },
            price: { x: 310, w: 90 },
            total: { x: 410, w: 105 },
        };
        doc.fontSize(9).fillColor('#666');
        doc.text('محصول', cols.name.x, doc.y, { width: cols.name.w, align: 'right' });
        const y0 = doc.y - 12;
        doc.text('تعداد', cols.qty.x, y0, { width: cols.qty.w, align: 'center' });
        doc.text('فی', cols.price.x, y0, { width: cols.price.w, align: 'left' });
        doc.text('جمع', cols.total.x, y0, { width: cols.total.w, align: 'left' });
        doc.moveDown(0.5);
        doc
            .moveTo(40, doc.y)
            .lineTo(555, doc.y)
            .strokeColor('#ddd')
            .stroke();
        doc.moveDown(0.4);
        doc.fillColor('#111').fontSize(10);
        for (const item of invoice.items || []) {
            const y = doc.y;
            doc.text(item.productName || '—', cols.name.x, y, {
                width: cols.name.w,
                align: 'right',
            });
            doc.text(String(item.quantity), cols.qty.x, y, { width: cols.qty.w, align: 'center' });
            doc.text(money(item.unitPrice), cols.price.x, y, { width: cols.price.w, align: 'left' });
            doc.text(money(item.totalPrice), cols.total.x, y, { width: cols.total.w, align: 'left' });
            doc.moveDown(0.55);
        }
        doc.moveDown(0.4);
        doc
            .moveTo(40, doc.y)
            .lineTo(555, doc.y)
            .strokeColor('#ddd')
            .stroke();
        doc.moveDown(0.6);
        doc.fontSize(11).fillColor('#000');
        doc.text(`جمع تعداد: ${invoice.totalQuantity}`, { align: 'right', width: pageW });
        doc.fontSize(13).text(`مبلغ کل: ${money(invoice.totalAmount)} تومان`, {
            align: 'right',
            width: pageW,
        });
        if (typeof invoice.profit === 'number') {
            doc
                .fontSize(10)
                .fillColor('#166534')
                .text(`سود: ${money(invoice.profit)} تومان (${Number(invoice.profitPercent || 0).toFixed(1)}٪)`, { align: 'right', width: pageW });
        }
        doc.moveDown(0.5).fillColor('#333').fontSize(10);
        doc.text(`روش پرداخت: ${PAY[invoice.paymentMethod || ''] || invoice.paymentMethod || '—'}`, {
            align: 'right',
            width: pageW,
        });
        doc.text(`وضعیت: ${PAY[invoice.paymentStatus || ''] || invoice.paymentStatus || '—'}`, {
            align: 'right',
            width: pageW,
        });
        if (invoice.paymentDueDate) {
            doc.text(`سررسید: ${faDate(invoice.paymentDueDate)}`, { align: 'right', width: pageW });
        }
        if (invoice.notes) {
            doc.moveDown(0.3).text(`توضیحات: ${invoice.notes}`, { align: 'right', width: pageW });
        }
        doc.moveDown(2);
        doc.fontSize(8).fillColor('#999').text('Ario Sugar · Sale Invoice', { align: 'center' });
        doc.end();
    });
}
//# sourceMappingURL=sale-invoice-pdf.js.map