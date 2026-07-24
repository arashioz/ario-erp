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
exports.AccountingService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const account_schema_1 = require("./schemas/account.schema");
const cashbox_schema_1 = require("./schemas/cashbox.schema");
const bank_account_schema_1 = require("./schemas/bank-account.schema");
const ledger_entry_schema_1 = require("./schemas/ledger-entry.schema");
const expense_schema_1 = require("./schemas/expense.schema");
const income_schema_1 = require("./schemas/income.schema");
const journal_entry_schema_1 = require("./schemas/journal-entry.schema");
const payment_schema_1 = require("./schemas/payment.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const customer_schema_1 = require("../customers/customer.schema");
const product_schema_1 = require("../products/product.schema");
const accounting_seed_1 = require("./accounting.seed");
let AccountingService = class AccountingService {
    accountModel;
    cashboxModel;
    bankModel;
    ledgerModel;
    expenseModel;
    incomeModel;
    journalModel;
    paymentModel;
    saleInvoiceModel;
    customerModel;
    productModel;
    constructor(accountModel, cashboxModel, bankModel, ledgerModel, expenseModel, incomeModel, journalModel, paymentModel, saleInvoiceModel, customerModel, productModel) {
        this.accountModel = accountModel;
        this.cashboxModel = cashboxModel;
        this.bankModel = bankModel;
        this.ledgerModel = ledgerModel;
        this.expenseModel = expenseModel;
        this.incomeModel = incomeModel;
        this.journalModel = journalModel;
        this.paymentModel = paymentModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.customerModel = customerModel;
        this.productModel = productModel;
    }
    async onModuleInit() {
        await this.ensureChartOfAccounts();
    }
    async nextNumber(prefix, model, field) {
        const count = await model.countDocuments();
        return `${prefix}-${Date.now().toString().slice(-8)}-${count + 1}`;
    }
    async ensureChartOfAccounts() {
        const existing = await this.accountModel.find().select('code').lean();
        const existingCodes = new Set(existing.map((a) => a.code));
        const codeToId = new Map();
        const all = await this.accountModel.find().select('code _id').lean();
        for (const a of all)
            codeToId.set(a.code, a._id);
        let created = 0;
        for (const row of accounting_seed_1.DEFAULT_CHART) {
            if (existingCodes.has(row.code))
                continue;
            const parentId = row.parentCode ? codeToId.get(row.parentCode) : null;
            const doc = await this.accountModel.create({
                code: row.code,
                name: row.name,
                type: row.type,
                level: row.level,
                parent: parentId || null,
                description: row.description,
                isActive: true,
                balance: 0,
            });
            codeToId.set(row.code, doc._id);
            existingCodes.add(row.code);
            created += 1;
        }
        const cashAcc = codeToId.get('1101');
        const existingCash = await this.cashboxModel.countDocuments();
        if (existingCash === 0 && cashAcc) {
            await this.cashboxModel.create({
                name: 'صندوق اصلی',
                openingBalance: 0,
                currentBalance: 0,
                closingBalance: 0,
                account: cashAcc,
                isActive: true,
            });
        }
        return { seeded: created > 0, count: created };
    }
    listAccounts(type) {
        const q = {};
        if (type)
            q.type = type;
        return this.accountModel.find(q).sort({ code: 1 }).exec();
    }
    async createAccount(body) {
        if (!body.code || !body.name || !body.type) {
            throw new common_1.BadRequestException('کد، نام و نوع حساب الزامی است');
        }
        const exists = await this.accountModel.findOne({ code: body.code }).exec();
        if (exists)
            throw new common_1.BadRequestException('کد حساب تکراری است');
        let level = 1;
        if (body.parent) {
            const parent = await this.accountModel.findById(body.parent).exec();
            if (!parent)
                throw new common_1.NotFoundException('حساب والد یافت نشد');
            level = (parent.level || 1) + 1;
        }
        return this.accountModel.create({ ...body, level, balance: body.balance || 0, isActive: true });
    }
    async updateAccount(id, body) {
        const acc = await this.accountModel.findByIdAndUpdate(id, body, { new: true }).exec();
        if (!acc)
            throw new common_1.NotFoundException('حساب یافت نشد');
        return acc;
    }
    async accountByCode(code) {
        const acc = await this.accountModel.findOne({ code }).exec();
        if (!acc)
            throw new common_1.NotFoundException(`حساب ${code} یافت نشد — ابتدا seed حسابداری را بزنید`);
        return acc;
    }
    async postPurchaseInvoice(params) {
        const amount = Number(params.totalAmount);
        if (!(amount > 0))
            return;
        await this.ensureChartOfAccounts();
        const inv = await this.accountByCode('1301');
        const ap = await this.accountByCode('2101');
        const desc = `فاکتور خرید ${params.invoiceNumber}${params.supplier ? ` — ${params.supplier}` : ''}`;
        const date = params.date || new Date();
        await this.postLedger({
            accountId: inv._id,
            direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
            amount,
            description: desc,
            refType: ledger_entry_schema_1.LedgerRefType.PURCHASE_INVOICE,
            refId: params.invoiceId,
            date,
        });
        await this.postLedger({
            accountId: ap._id,
            direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
            amount,
            description: desc,
            refType: ledger_entry_schema_1.LedgerRefType.PURCHASE_INVOICE,
            refId: params.invoiceId,
            date,
        });
    }
    async postSaleInvoice(params) {
        const total = Number(params.totalAmount) || 0;
        const cost = Number(params.totalCost) || 0;
        if (!(total > 0) && !(cost > 0))
            return;
        await this.ensureChartOfAccounts();
        const date = params.date || new Date();
        const desc = `فاکتور فروش ${params.invoiceNumber}`;
        const pay = params.payments || {
            cashAmount: 0,
            cardAmount: 0,
            checkAmount: 0,
            creditAmount: 0,
        };
        if (total > 0) {
            const salesAcc = await this.accountByCode('4100');
            await this.postLedger({
                accountId: salesAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount: total,
                description: desc,
                refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                refId: params.invoiceId,
                customerId: params.customerId,
                date,
            });
            const cashAmt = Number(pay.cashAmount) || 0;
            const cardAmt = Number(pay.cardAmount) || 0;
            const checkAmt = Number(pay.checkAmount) || 0;
            const creditAmt = Number(pay.creditAmount) || 0;
            if (cashAmt > 0) {
                const cashAcc = await this.accountByCode('1101');
                const box = await this.cashboxModel.findOne({ isActive: true }).sort({ createdAt: 1 }).exec();
                await this.postLedger({
                    accountId: cashAcc._id,
                    direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                    amount: cashAmt,
                    description: `${desc} — نقد`,
                    refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                    refId: params.invoiceId,
                    cashboxId: box ? String(box._id) : undefined,
                    customerId: params.customerId,
                    paymentMethod: ledger_entry_schema_1.PaymentMethodType.CASH,
                    date,
                });
            }
            if (cardAmt > 0) {
                const bankAcc = await this.accountByCode('1102');
                const bank = await this.bankModel.findOne({ isActive: true }).sort({ createdAt: 1 }).exec();
                await this.postLedger({
                    accountId: bankAcc._id,
                    direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                    amount: cardAmt,
                    description: `${desc} — کارت`,
                    refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                    refId: params.invoiceId,
                    bankAccountId: bank ? String(bank._id) : undefined,
                    customerId: params.customerId,
                    paymentMethod: ledger_entry_schema_1.PaymentMethodType.CARD,
                    date,
                });
            }
            if (checkAmt > 0) {
                const ar = await this.accountByCode('1201');
                await this.postLedger({
                    accountId: ar._id,
                    direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                    amount: checkAmt,
                    description: `${desc} — چک`,
                    refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                    refId: params.invoiceId,
                    customerId: params.customerId,
                    paymentMethod: ledger_entry_schema_1.PaymentMethodType.CHEQUE,
                    date,
                });
            }
            if (creditAmt > 0) {
                const ar = await this.accountByCode('1201');
                await this.postLedger({
                    accountId: ar._id,
                    direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                    amount: creditAmt,
                    description: `${desc} — نسیه`,
                    refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                    refId: params.invoiceId,
                    customerId: params.customerId,
                    date,
                });
            }
        }
        if (cost > 0) {
            const cogs = await this.accountByCode('5200');
            const inv = await this.accountByCode('1301');
            await this.postLedger({
                accountId: cogs._id,
                direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount: cost,
                description: `${desc} — بهای تمام‌شده`,
                refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                refId: params.invoiceId,
                date,
            });
            await this.postLedger({
                accountId: inv._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount: cost,
                description: `${desc} — خروج از انبار`,
                refType: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
                refId: params.invoiceId,
                date,
            });
        }
    }
    mapRefType(refType) {
        const map = {
            purchase_invoice: ledger_entry_schema_1.LedgerRefType.PURCHASE_INVOICE,
            sale_invoice: ledger_entry_schema_1.LedgerRefType.SALE_INVOICE,
            official_invoice: ledger_entry_schema_1.LedgerRefType.OFFICIAL_INVOICE,
            return: ledger_entry_schema_1.LedgerRefType.RETURN,
            inventory_adjustment: ledger_entry_schema_1.LedgerRefType.INVENTORY_ADJUSTMENT,
            withdrawal: ledger_entry_schema_1.LedgerRefType.WITHDRAWAL,
            salary: ledger_entry_schema_1.LedgerRefType.SALARY,
        };
        return map[refType] || ledger_entry_schema_1.LedgerRefType.MANUAL;
    }
    async postOfficialInvoice(params) {
        const finalAmount = Number(params.finalAmount) || 0;
        if (!(finalAmount > 0))
            return;
        await this.ensureChartOfAccounts();
        const date = params.date || new Date();
        const desc = `فاکتور رسمی ${params.invoiceNumber}${params.customerName ? ` — ${params.customerName}` : ''}`;
        const vat = Number(params.vatAmount) || 0;
        const otherTax = Number(params.taxAmount) || 0;
        const shipping = Number(params.shippingCost) || 0;
        const netSales = Math.max(0, finalAmount - vat - otherTax - shipping);
        if (netSales > 0) {
            const salesAcc = await this.accountByCode('4100');
            await this.postLedger({
                accountId: salesAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount: netSales,
                description: desc,
                refType: ledger_entry_schema_1.LedgerRefType.OFFICIAL_INVOICE,
                refId: params.invoiceId,
                customerId: params.customerId,
                date,
            });
        }
        if (vat > 0) {
            const vatAcc = await this.accountByCode('2201');
            await this.postLedger({
                accountId: vatAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount: vat,
                description: `${desc} — VAT`,
                refType: ledger_entry_schema_1.LedgerRefType.OFFICIAL_INVOICE,
                refId: params.invoiceId,
                date,
            });
        }
        if (otherTax > 0) {
            const vatAcc = await this.accountByCode('2201');
            await this.postLedger({
                accountId: vatAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount: otherTax,
                description: `${desc} — مالیات`,
                refType: ledger_entry_schema_1.LedgerRefType.OFFICIAL_INVOICE,
                refId: params.invoiceId,
                date,
            });
        }
        if (shipping > 0) {
            const otherIncome = await this.accountByCode('4300');
            await this.postLedger({
                accountId: otherIncome._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount: shipping,
                description: `${desc} — حمل`,
                refType: ledger_entry_schema_1.LedgerRefType.OFFICIAL_INVOICE,
                refId: params.invoiceId,
                date,
            });
        }
        const ar = await this.accountByCode('1201');
        await this.postLedger({
            accountId: ar._id,
            direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
            amount: finalAmount,
            description: `${desc} — مطالبات`,
            refType: ledger_entry_schema_1.LedgerRefType.OFFICIAL_INVOICE,
            refId: params.invoiceId,
            customerId: params.customerId,
            date,
        });
    }
    async reverseByRef(refType, refId, description) {
        const mapped = this.mapRefType(refType);
        const entries = await this.ledgerModel.find({ refType: mapped, refId }).exec();
        for (const e of entries) {
            await this.postLedger({
                accountId: e.account,
                direction: e.direction === ledger_entry_schema_1.LedgerDirection.DEBIT
                    ? ledger_entry_schema_1.LedgerDirection.CREDIT
                    : ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount: e.amount,
                description,
                refType: mapped,
                refId: `rev-${refId}`,
                cashboxId: e.cashbox ? String(e.cashbox) : undefined,
                bankAccountId: e.bankAccount ? String(e.bankAccount) : undefined,
                customerId: e.customer ? String(e.customer) : undefined,
                paymentMethod: e.paymentMethod,
                date: new Date(),
            });
        }
        return { reversed: entries.length };
    }
    async postLedger(params) {
        const amount = Number(params.amount);
        if (!(amount > 0))
            throw new common_1.BadRequestException('مبلغ باید مثبت باشد');
        const account = await this.accountModel.findById(params.accountId).exec();
        if (!account)
            throw new common_1.NotFoundException('حساب یافت نشد');
        const isDebitNormal = [account_schema_1.AccountType.ASSET, account_schema_1.AccountType.EXPENSE].includes(account.type);
        let delta = amount;
        if (params.direction === ledger_entry_schema_1.LedgerDirection.DEBIT) {
            delta = isDebitNormal ? amount : -amount;
        }
        else {
            delta = isDebitNormal ? -amount : amount;
        }
        account.balance = (account.balance || 0) + delta;
        await account.save();
        let cashboxBalanceAfter = 0;
        let bankBalanceAfter = 0;
        if (params.cashboxId) {
            const box = await this.cashboxModel.findById(params.cashboxId).exec();
            if (!box)
                throw new common_1.NotFoundException('صندوق یافت نشد');
            const cashDelta = params.direction === ledger_entry_schema_1.LedgerDirection.DEBIT ? amount : -amount;
            box.currentBalance = (box.currentBalance || 0) + cashDelta;
            if (box.currentBalance < -0.01) {
                throw new common_1.BadRequestException('موجودی صندوق کافی نیست');
            }
            await box.save();
            cashboxBalanceAfter = box.currentBalance;
        }
        if (params.bankAccountId) {
            const bank = await this.bankModel.findById(params.bankAccountId).exec();
            if (!bank)
                throw new common_1.NotFoundException('حساب بانکی یافت نشد');
            const bankDelta = params.direction === ledger_entry_schema_1.LedgerDirection.DEBIT ? amount : -amount;
            bank.currentBalance = (bank.currentBalance || 0) + bankDelta;
            if (bank.currentBalance < -0.01) {
                throw new common_1.BadRequestException('موجودی بانک کافی نیست');
            }
            await bank.save();
            bankBalanceAfter = bank.currentBalance;
        }
        const entryNumber = await this.nextNumber('LED', this.ledgerModel, 'entryNumber');
        return this.ledgerModel.create({
            entryNumber,
            date: params.date || new Date(),
            account: account._id,
            direction: params.direction,
            amount,
            description: params.description,
            refType: params.refType || ledger_entry_schema_1.LedgerRefType.MANUAL,
            refId: params.refId,
            cashbox: params.cashboxId || undefined,
            bankAccount: params.bankAccountId || undefined,
            customer: params.customerId || undefined,
            paymentMethod: params.paymentMethod,
            balanceAfter: account.balance,
        });
    }
    listLedger(filters) {
        const q = {};
        if (filters.accountId)
            q.account = new mongoose_2.Types.ObjectId(filters.accountId);
        if (filters.cashboxId)
            q.cashbox = new mongoose_2.Types.ObjectId(filters.cashboxId);
        if (filters.bankAccountId)
            q.bankAccount = new mongoose_2.Types.ObjectId(filters.bankAccountId);
        if (filters.customerId)
            q.customer = new mongoose_2.Types.ObjectId(filters.customerId);
        if (filters.from || filters.to) {
            q.date = {};
            if (filters.from)
                q.date.$gte = new Date(filters.from);
            if (filters.to) {
                const end = new Date(filters.to);
                end.setHours(23, 59, 59, 999);
                q.date.$lte = end;
            }
        }
        return this.ledgerModel
            .find(q)
            .populate('account', 'code name type')
            .populate('cashbox', 'name')
            .populate('bankAccount', 'name bankName')
            .populate('customer', 'name phone')
            .sort({ date: -1 })
            .limit(filters.limit || 200)
            .exec();
    }
    listCashboxes() {
        return this.cashboxModel.find().sort({ name: 1 }).exec();
    }
    async createCashbox(body) {
        if (!body.name?.trim())
            throw new common_1.BadRequestException('نام صندوق الزامی است');
        const opening = Number(body.openingBalance) || 0;
        const cashAcc = await this.accountModel.findOne({ code: '1101' }).exec();
        const box = await this.cashboxModel.create({
            name: body.name.trim(),
            location: body.location,
            openingBalance: opening,
            currentBalance: 0,
            closingBalance: 0,
            account: cashAcc?._id,
            notes: body.notes,
            isActive: true,
        });
        if (opening > 0 && cashAcc) {
            await this.postLedger({
                accountId: cashAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount: opening,
                description: `موجودی اول دوره صندوق ${box.name}`,
                refType: ledger_entry_schema_1.LedgerRefType.OPENING,
                refId: String(box._id),
                cashboxId: String(box._id),
            });
        }
        else if (opening === 0) {
        }
        return this.cashboxModel.findById(box._id).exec();
    }
    async updateCashbox(id, body) {
        const box = await this.cashboxModel.findByIdAndUpdate(id, body, { new: true }).exec();
        if (!box)
            throw new common_1.NotFoundException('صندوق یافت نشد');
        return box;
    }
    async closeCashbox(id) {
        const box = await this.cashboxModel.findById(id).exec();
        if (!box)
            throw new common_1.NotFoundException('صندوق یافت نشد');
        box.closingBalance = box.currentBalance;
        await box.save();
        return box;
    }
    listBanks() {
        return this.bankModel.find().sort({ name: 1 }).exec();
    }
    async createBank(body) {
        if (!body.name || !body.bankName)
            throw new common_1.BadRequestException('نام و بانک الزامی است');
        const opening = Number(body.openingBalance) || 0;
        const bankAcc = await this.accountModel.findOne({ code: '1102' }).exec();
        const bank = await this.bankModel.create({
            ...body,
            openingBalance: opening,
            currentBalance: 0,
            account: bankAcc?._id,
            isActive: true,
        });
        if (opening > 0 && bankAcc) {
            await this.postLedger({
                accountId: bankAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount: opening,
                description: `موجودی اول دوره بانک ${bank.name}`,
                refType: ledger_entry_schema_1.LedgerRefType.OPENING,
                refId: String(bank._id),
                bankAccountId: String(bank._id),
            });
        }
        return this.bankModel.findById(bank._id).exec();
    }
    async updateBank(id, body) {
        const bank = await this.bankModel.findByIdAndUpdate(id, body, { new: true }).exec();
        if (!bank)
            throw new common_1.NotFoundException('حساب بانکی یافت نشد');
        return bank;
    }
    listExpenses() {
        return this.expenseModel.find().sort({ date: -1 }).limit(200).exec();
    }
    async createExpense(body) {
        const amount = Number(body.amount);
        if (!(amount > 0))
            throw new common_1.BadRequestException('مبلغ نامعتبر');
        if (!body.cashboxId && !body.bankAccountId) {
            throw new common_1.BadRequestException('صندوق یا بانک پرداخت‌کننده را مشخص کنید');
        }
        const expenseNumber = await this.nextNumber('EXP', this.expenseModel, 'expenseNumber');
        const expenseAcc = (await this.accountModel.findOne({ code: '5100' }).exec()) ||
            (await this.accountModel.findOne({ type: account_schema_1.AccountType.EXPENSE }).exec());
        const cashAcc = await this.accountModel.findOne({ code: body.cashboxId ? '1101' : '1102' }).exec();
        const expense = await this.expenseModel.create({
            expenseNumber,
            date: body.date ? new Date(body.date) : new Date(),
            category: body.category,
            amount,
            description: body.description,
            status: expense_schema_1.DocStatus.POSTED,
            cashbox: body.cashboxId,
            bankAccount: body.bankAccountId,
            expenseAccount: expenseAcc?._id,
            payee: body.payee,
        });
        if (expenseAcc) {
            await this.postLedger({
                accountId: expenseAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount,
                description: `هزینه ${body.category}: ${body.description || ''}`,
                refType: ledger_entry_schema_1.LedgerRefType.EXPENSE,
                refId: String(expense._id),
                date: expense.date,
            });
        }
        if (cashAcc) {
            await this.postLedger({
                accountId: cashAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount,
                description: `پرداخت هزینه ${expenseNumber}`,
                refType: ledger_entry_schema_1.LedgerRefType.EXPENSE,
                refId: String(expense._id),
                cashboxId: body.cashboxId,
                bankAccountId: body.bankAccountId,
                date: expense.date,
            });
        }
        return expense;
    }
    listIncomes() {
        return this.incomeModel.find().sort({ date: -1 }).limit(200).exec();
    }
    async createIncome(body) {
        const amount = Number(body.amount);
        if (!(amount > 0))
            throw new common_1.BadRequestException('مبلغ نامعتبر');
        if (!body.cashboxId && !body.bankAccountId) {
            throw new common_1.BadRequestException('صندوق یا بانک دریافت‌کننده الزامی است');
        }
        const incomeNumber = await this.nextNumber('INC', this.incomeModel, 'incomeNumber');
        const revAcc = (await this.accountModel.findOne({ code: '4100' }).exec()) ||
            (await this.accountModel.findOne({ type: account_schema_1.AccountType.REVENUE }).exec());
        const cashAcc = await this.accountModel.findOne({ code: body.cashboxId ? '1101' : '1102' }).exec();
        const income = await this.incomeModel.create({
            incomeNumber,
            date: body.date ? new Date(body.date) : new Date(),
            category: body.category,
            amount,
            description: body.description,
            status: expense_schema_1.DocStatus.POSTED,
            cashbox: body.cashboxId,
            bankAccount: body.bankAccountId,
            customer: body.customerId,
        });
        if (cashAcc) {
            await this.postLedger({
                accountId: cashAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount,
                description: `دریافت درآمد ${incomeNumber}`,
                refType: ledger_entry_schema_1.LedgerRefType.INCOME,
                refId: String(income._id),
                cashboxId: body.cashboxId,
                bankAccountId: body.bankAccountId,
                customerId: body.customerId,
                date: income.date,
            });
        }
        if (revAcc) {
            await this.postLedger({
                accountId: revAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount,
                description: `درآمد ${body.category}`,
                refType: ledger_entry_schema_1.LedgerRefType.INCOME,
                refId: String(income._id),
                date: income.date,
            });
        }
        return income;
    }
    listPayments(kind) {
        const q = {};
        if (kind)
            q.kind = kind;
        return this.paymentModel
            .find(q)
            .populate('customer', 'name phone')
            .populate('cashbox', 'name')
            .populate('bankAccount', 'name')
            .sort({ date: -1 })
            .limit(200)
            .exec();
    }
    async createPayment(body) {
        const amount = Number(body.amount);
        if (!(amount > 0))
            throw new common_1.BadRequestException('مبلغ نامعتبر');
        if (!body.cashboxId && !body.bankAccountId) {
            throw new common_1.BadRequestException('صندوق یا بانک را مشخص کنید');
        }
        const paymentNumber = await this.nextNumber(body.kind === 'receipt' ? 'RCP' : 'PAY', this.paymentModel, 'paymentNumber');
        const doc = await this.paymentModel.create({
            paymentNumber,
            date: body.date ? new Date(body.date) : new Date(),
            kind: body.kind,
            amount,
            method: body.method,
            status: payment_schema_1.PaymentStatus.PAID,
            customer: body.customerId,
            partyName: body.partyName,
            cashbox: body.cashboxId,
            bankAccount: body.bankAccountId,
            saleInvoiceId: body.saleInvoiceId,
            description: body.description,
            docStatus: expense_schema_1.DocStatus.POSTED,
            paidAmount: amount,
            remainingAmount: 0,
        });
        const cashAcc = await this.accountModel
            .findOne({ code: body.cashboxId ? '1101' : '1102' })
            .exec();
        const arAcc = await this.accountModel.findOne({ code: '1201' }).exec();
        const apAcc = await this.accountModel.findOne({ code: '2101' }).exec();
        if (body.kind === 'receipt' && cashAcc) {
            await this.postLedger({
                accountId: cashAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                amount,
                description: `رسید دریافت ${paymentNumber}`,
                refType: ledger_entry_schema_1.LedgerRefType.RECEIPT,
                refId: String(doc._id),
                cashboxId: body.cashboxId,
                bankAccountId: body.bankAccountId,
                customerId: body.customerId,
                paymentMethod: body.method,
            });
            if (arAcc) {
                await this.postLedger({
                    accountId: arAcc._id,
                    direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                    amount,
                    description: `تسویه مطالبات ${paymentNumber}`,
                    refType: ledger_entry_schema_1.LedgerRefType.RECEIPT,
                    refId: String(doc._id),
                    customerId: body.customerId,
                });
            }
        }
        if (body.kind === 'payment' && cashAcc) {
            await this.postLedger({
                accountId: cashAcc._id,
                direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                amount,
                description: `پرداخت ${paymentNumber}`,
                refType: ledger_entry_schema_1.LedgerRefType.PAYMENT,
                refId: String(doc._id),
                cashboxId: body.cashboxId,
                bankAccountId: body.bankAccountId,
                paymentMethod: body.method,
            });
            if (apAcc) {
                await this.postLedger({
                    accountId: apAcc._id,
                    direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                    amount,
                    description: `تسویه بدهی ${paymentNumber}`,
                    refType: ledger_entry_schema_1.LedgerRefType.PAYMENT,
                    refId: String(doc._id),
                });
            }
        }
        return doc;
    }
    listJournals() {
        return this.journalModel.find().sort({ date: -1 }).limit(100).exec();
    }
    async createJournal(body) {
        if (!body.lines?.length)
            throw new common_1.BadRequestException('حداقل دو ردیف لازم است');
        let totalDebit = 0;
        let totalCredit = 0;
        const lines = body.lines.map((l) => {
            const debit = Number(l.debit) || 0;
            const credit = Number(l.credit) || 0;
            if (debit > 0 && credit > 0)
                throw new common_1.BadRequestException('هر ردیف فقط بدهکار یا بستانکار');
            totalDebit += debit;
            totalCredit += credit;
            return {
                account: new mongoose_2.Types.ObjectId(l.accountId),
                debit,
                credit,
                description: l.description,
            };
        });
        if (Math.abs(totalDebit - totalCredit) > 0.01) {
            throw new common_1.BadRequestException('جمع بدهکار و بستانکار برابر نیست');
        }
        const journalNumber = await this.nextNumber('JRN', this.journalModel, 'journalNumber');
        const status = body.post ? expense_schema_1.DocStatus.POSTED : expense_schema_1.DocStatus.DRAFT;
        const journal = await this.journalModel.create({
            journalNumber,
            date: body.date ? new Date(body.date) : new Date(),
            description: body.description,
            lines,
            status,
            totalDebit,
            totalCredit,
        });
        if (status === expense_schema_1.DocStatus.POSTED) {
            for (const line of lines) {
                if (line.debit > 0) {
                    await this.postLedger({
                        accountId: line.account,
                        direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                        amount: line.debit,
                        description: body.description || line.description,
                        refType: ledger_entry_schema_1.LedgerRefType.JOURNAL,
                        refId: String(journal._id),
                        date: journal.date,
                    });
                }
                if (line.credit > 0) {
                    await this.postLedger({
                        accountId: line.account,
                        direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                        amount: line.credit,
                        description: body.description || line.description,
                        refType: ledger_entry_schema_1.LedgerRefType.JOURNAL,
                        refId: String(journal._id),
                        date: journal.date,
                    });
                }
            }
        }
        return journal;
    }
    async postJournal(id) {
        const journal = await this.journalModel.findById(id).exec();
        if (!journal)
            throw new common_1.NotFoundException('سند یافت نشد');
        if (journal.status === expense_schema_1.DocStatus.POSTED)
            return journal;
        for (const line of journal.lines) {
            if (line.debit > 0) {
                await this.postLedger({
                    accountId: line.account,
                    direction: ledger_entry_schema_1.LedgerDirection.DEBIT,
                    amount: line.debit,
                    description: journal.description || line.description,
                    refType: ledger_entry_schema_1.LedgerRefType.JOURNAL,
                    refId: String(journal._id),
                    date: journal.date,
                });
            }
            if (line.credit > 0) {
                await this.postLedger({
                    accountId: line.account,
                    direction: ledger_entry_schema_1.LedgerDirection.CREDIT,
                    amount: line.credit,
                    description: journal.description || line.description,
                    refType: ledger_entry_schema_1.LedgerRefType.JOURNAL,
                    refId: String(journal._id),
                    date: journal.date,
                });
            }
        }
        journal.status = expense_schema_1.DocStatus.POSTED;
        await journal.save();
        return journal;
    }
    async customerFinancial(customerId) {
        if (!mongoose_2.Types.ObjectId.isValid(customerId))
            throw new common_1.NotFoundException('مشتری یافت نشد');
        const customer = await this.customerModel.findById(customerId).exec();
        if (!customer)
            throw new common_1.NotFoundException('مشتری یافت نشد');
        const invoices = await this.saleInvoiceModel
            .find({ customer: new mongoose_2.Types.ObjectId(customerId) })
            .sort({ date: -1 })
            .lean()
            .exec();
        const totalInvoiced = invoices.reduce((s, i) => s + (i.totalAmount || 0), 0);
        const paid = invoices.reduce((s, i) => {
            const p = i.payments || {};
            return s + (p.cashAmount || 0) + (p.cardAmount || 0) + (p.checkAmount || 0);
        }, 0);
        const credit = invoices.reduce((s, i) => s + (i.payments?.creditAmount || 0), 0);
        const debt = Math.max(0, totalInvoiced - paid);
        const payments = await this.paymentModel
            .find({ customer: new mongoose_2.Types.ObjectId(customerId) })
            .sort({ date: -1 })
            .limit(50)
            .exec();
        return {
            customer,
            creditLimit: customer.creditLimit || 0,
            totalInvoiced,
            paidAmount: paid,
            creditAmount: credit,
            currentDebt: debt,
            remainingBalance: debt,
            purchaseHistory: invoices.slice(0, 30),
            paymentHistory: payments,
        };
    }
    async dashboard() {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const [cashboxes, banks, todaySales, todayExpenses, todayIncome, unpaid] = await Promise.all([
            this.cashboxModel.find({ isActive: true }).exec(),
            this.bankModel.find({ isActive: true }).exec(),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfDay } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.expenseModel.aggregate([
                { $match: { date: { $gte: startOfDay }, status: expense_schema_1.DocStatus.POSTED } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            this.incomeModel.aggregate([
                { $match: { date: { $gte: startOfDay }, status: expense_schema_1.DocStatus.POSTED } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { paymentStatus: { $in: ['unpaid', 'partial'] } } },
                {
                    $group: {
                        _id: null,
                        total: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
            ]),
        ]);
        const cashBalance = cashboxes.reduce((s, c) => s + (c.currentBalance || 0), 0);
        const bankBalance = banks.reduce((s, b) => s + (b.currentBalance || 0), 0);
        const inventory = await this.productModel.aggregate([
            {
                $group: {
                    _id: null,
                    value: { $sum: { $multiply: ['$stock', '$purchasePrice'] } },
                },
            },
        ]);
        const apAcc = await this.accountModel.findOne({ code: '2101' }).exec();
        return {
            cashBalance,
            bankBalance,
            todaySales: todaySales[0]?.total || 0,
            todaySalesCount: todaySales[0]?.count || 0,
            todayIncome: todayIncome[0]?.total || 0,
            todayExpenses: todayExpenses[0]?.total || 0,
            outstandingReceivables: unpaid[0]?.total || 0,
            outstandingReceivablesCount: unpaid[0]?.count || 0,
            outstandingPayables: Math.max(0, apAcc?.balance || 0),
            inventoryValue: inventory[0]?.value || 0,
            cashboxes: cashboxes.map((c) => ({
                _id: c._id,
                name: c.name,
                currentBalance: c.currentBalance,
            })),
            banks: banks.map((b) => ({
                _id: b._id,
                name: b.name,
                bankName: b.bankName,
                currentBalance: b.currentBalance,
            })),
        };
    }
    async reports(from, to) {
        const start = from ? new Date(from) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        const end = to ? new Date(to) : new Date();
        if (to && !String(to).includes('T'))
            end.setHours(23, 59, 59, 999);
        const match = { date: { $gte: start, $lte: end } };
        const [salesByDay, expensesByCat, incomeTotal, expenseTotal, topCustomers, unpaid] = await Promise.all([
            this.saleInvoiceModel.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
                        revenue: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                        profit: { $sum: { $ifNull: ['$profit', 0] } },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
            this.expenseModel.aggregate([
                { $match: { ...match, status: expense_schema_1.DocStatus.POSTED } },
                { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
                { $sort: { total: -1 } },
            ]),
            this.incomeModel.aggregate([
                { $match: { ...match, status: expense_schema_1.DocStatus.POSTED } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            this.expenseModel.aggregate([
                { $match: { ...match, status: expense_schema_1.DocStatus.POSTED } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: '$customer',
                        total: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { total: -1 } },
                { $limit: 10 },
                {
                    $lookup: {
                        from: 'customers',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'c',
                    },
                },
                { $unwind: { path: '$c', preserveNullAndEmptyArrays: true } },
                { $project: { name: '$c.name', phone: '$c.phone', total: 1, count: 1 } },
            ]),
            this.saleInvoiceModel
                .find({
                paymentStatus: {
                    $in: [sale_invoice_schema_1.InvoicePaymentStatus.UNPAID, sale_invoice_schema_1.InvoicePaymentStatus.PARTIAL],
                },
            })
                .populate('customer', 'name phone')
                .sort({ date: -1 })
                .limit(30)
                .lean()
                .exec(),
        ]);
        const salesRevenue = salesByDay.reduce((s, d) => s + d.revenue, 0);
        const salesProfit = salesByDay.reduce((s, d) => s + (d.profit || 0), 0);
        const expenses = expenseTotal[0]?.total || 0;
        const otherIncome = incomeTotal[0]?.total || 0;
        return {
            from: start.toISOString(),
            to: end.toISOString(),
            salesRevenue,
            salesProfit,
            expenses,
            otherIncome,
            netProfit: salesProfit + otherIncome - expenses,
            cashFlow: salesRevenue + otherIncome - expenses,
            salesByDay,
            expensesByCategory: expensesByCat,
            topCustomers,
            outstandingInvoices: unpaid,
        };
    }
};
exports.AccountingService = AccountingService;
exports.AccountingService = AccountingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(account_schema_1.Account.name)),
    __param(1, (0, mongoose_1.InjectModel)(cashbox_schema_1.Cashbox.name)),
    __param(2, (0, mongoose_1.InjectModel)(bank_account_schema_1.BankAccount.name)),
    __param(3, (0, mongoose_1.InjectModel)(ledger_entry_schema_1.LedgerEntry.name)),
    __param(4, (0, mongoose_1.InjectModel)(expense_schema_1.Expense.name)),
    __param(5, (0, mongoose_1.InjectModel)(income_schema_1.Income.name)),
    __param(6, (0, mongoose_1.InjectModel)(journal_entry_schema_1.JournalEntry.name)),
    __param(7, (0, mongoose_1.InjectModel)(payment_schema_1.AccPayment.name)),
    __param(8, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __param(9, (0, mongoose_1.InjectModel)(customer_schema_1.Customer.name)),
    __param(10, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], AccountingService);
//# sourceMappingURL=accounting.service.js.map