"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemindersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const reminder_schema_1 = require("./reminder.schema");
const follow_up_schema_1 = require("../follow-ups/follow-up.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const check_schema_1 = require("../checks/check.schema");
let RemindersService = class RemindersService {
    reminderModel;
    followUpModel;
    saleInvoiceModel;
    checkModel;
    constructor(reminderModel, followUpModel, saleInvoiceModel, checkModel) {
        this.reminderModel = reminderModel;
        this.followUpModel = followUpModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.checkModel = checkModel;
    }
    list(includeDone = false) {
        const q = {};
        if (!includeDone)
            q.done = { $ne: true };
        return this.reminderModel
            .find(q)
            .populate('customer', 'name phone')
            .sort({ remindAt: 1 })
            .limit(200)
            .exec();
    }
    async create(body) {
        if (!body.title?.trim())
            throw new common_1.BadRequestException('عنوان الزامی است');
        if (!body.remindAt)
            throw new common_1.BadRequestException('تاریخ یادآوری الزامی است');
        return this.reminderModel.create({
            title: body.title.trim(),
            body: body.body || '',
            remindAt: new Date(body.remindAt),
            customer: body.customerId ? new mongoose_2.Types.ObjectId(body.customerId) : undefined,
            customerName: body.customerName,
            customerPhone: body.customerPhone,
            kind: body.kind || 'general',
            done: false,
        });
    }
    async update(id, body) {
        const update = {};
        if (body.title !== undefined)
            update.title = body.title;
        if (body.body !== undefined)
            update.body = body.body;
        if (body.remindAt !== undefined)
            update.remindAt = new Date(body.remindAt);
        if (body.kind !== undefined)
            update.kind = body.kind;
        if (body.done !== undefined) {
            update.done = body.done;
            update.doneAt = body.done ? new Date() : null;
        }
        const doc = await this.reminderModel
            .findByIdAndUpdate(id, update, { new: true })
            .populate('customer', 'name phone')
            .exec();
        if (!doc)
            throw new common_1.NotFoundException('یادآور یافت نشد');
        return doc;
    }
    async remove(id) {
        const doc = await this.reminderModel.findByIdAndDelete(id).exec();
        if (!doc)
            throw new common_1.NotFoundException('یادآور یافت نشد');
        return { success: true };
    }
    async dashboard(daysAhead = 14) {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const endAhead = new Date(startOfDay);
        endAhead.setDate(endAhead.getDate() + daysAhead);
        endAhead.setHours(23, 59, 59, 999);
        const [notes, creditOpen, checks, scheduledFollowUps] = await Promise.all([
            this.reminderModel
                .find({
                done: { $ne: true },
                remindAt: { $lte: endAhead },
            })
                .populate('customer', 'name phone')
                .sort({ remindAt: 1 })
                .limit(50)
                .lean()
                .exec(),
            this.saleInvoiceModel
                .find({
                paymentStatus: {
                    $in: [sale_invoice_schema_1.InvoicePaymentStatus.UNPAID, sale_invoice_schema_1.InvoicePaymentStatus.PARTIAL],
                },
                paymentDueDate: { $exists: true, $ne: null },
            })
                .populate('customer', 'name phone')
                .sort({ paymentDueDate: 1 })
                .limit(80)
                .lean()
                .exec(),
            this.checkModel
                .find({
                status: check_schema_1.CheckStatus.PENDING,
                dueDate: { $lte: endAhead },
            })
                .sort({ dueDate: 1 })
                .limit(30)
                .lean()
                .exec(),
            this.followUpModel
                .find({
                done: { $ne: true },
                remindAt: { $exists: true, $ne: null, $lte: endAhead },
            })
                .populate('customer', 'name phone')
                .sort({ remindAt: 1 })
                .limit(30)
                .lean()
                .exec(),
        ]);
        const items = [];
        for (const n of notes) {
            const at = new Date(n.remindAt);
            items.push({
                id: String(n._id),
                source: 'note',
                title: n.title,
                body: n.body || '',
                remindAt: n.remindAt,
                overdue: at < startOfDay,
                href: '/admin/reminders',
                phone: n.customer?.phone || n.customerPhone,
            });
        }
        for (const inv of creditOpen) {
            const cust = inv.customer;
            const due = inv.paymentDueDate ? new Date(inv.paymentDueDate) : null;
            if (!due)
                continue;
            if (due > endAhead)
                continue;
            const creditAmt = inv.payments?.creditAmount || inv.totalAmount;
            items.push({
                id: String(inv._id),
                source: 'credit',
                title: `نسیه · ${inv.invoiceNumber}`,
                body: `${cust?.name || 'مشتری'} · ${creditAmt} ت`,
                remindAt: due,
                overdue: due < startOfDay,
                href: '/admin/sales-invoices',
                phone: cust?.phone,
                canMarkPaid: true,
            });
        }
        for (const ch of checks) {
            const at = new Date(ch.dueDate);
            items.push({
                id: String(ch._id),
                source: 'check',
                title: `چک ${ch.checkNumber}`,
                body: `${ch.customerName || ''} · ${ch.amount} ت`,
                remindAt: ch.dueDate,
                overdue: at < startOfDay,
                href: '/admin/checks',
                phone: ch.customerPhone,
            });
        }
        for (const fu of scheduledFollowUps) {
            const cust = fu.customer;
            items.push({
                id: String(fu._id),
                source: 'followup',
                title: `تماس با ${cust?.name || 'مشتری'}`,
                body: fu.notes || 'یادآور تماس فروش',
                remindAt: fu.remindAt,
                overdue: new Date(fu.remindAt) < startOfDay,
                href: '/admin/follow-ups',
                phone: cust?.phone,
            });
        }
        items.sort((a, b) => new Date(a.remindAt).getTime() - new Date(b.remindAt).getTime());
        const overdueCount = items.filter((i) => i.overdue).length;
        const todayCount = items.filter((i) => {
            const d = new Date(i.remindAt);
            return (!i.overdue &&
                d >= startOfDay &&
                d < new Date(startOfDay.getTime() + 86400000));
        }).length;
        return {
            daysAhead,
            overdueCount,
            todayCount,
            total: items.length,
            items,
        };
    }
};
exports.RemindersService = RemindersService;
exports.RemindersService = RemindersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(reminder_schema_1.Reminder.name)),
    __param(1, (0, mongoose_1.InjectModel)(follow_up_schema_1.FollowUp.name)),
    __param(2, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __param(3, (0, mongoose_1.InjectModel)(check_schema_1.Check.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], RemindersService);
//# sourceMappingURL=reminders.service.js.map