import { OnModuleInit } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import { Account, AccountDocument } from './schemas/account.schema';
import { Cashbox, CashboxDocument } from './schemas/cashbox.schema';
import { BankAccount, BankAccountDocument } from './schemas/bank-account.schema';
import { LedgerEntry, LedgerEntryDocument, PaymentMethodType } from './schemas/ledger-entry.schema';
import { Expense, ExpenseDocument, ExpenseCategory } from './schemas/expense.schema';
import { Income, IncomeDocument, IncomeCategory } from './schemas/income.schema';
import { JournalEntry, JournalEntryDocument } from './schemas/journal-entry.schema';
import { AccPayment, AccPaymentDocument } from './schemas/payment.schema';
import { SaleInvoice, SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
import { Customer, CustomerDocument } from '../customers/customer.schema';
import { ProductDocument } from '../products/product.schema';
export declare class AccountingService implements OnModuleInit {
    private accountModel;
    private cashboxModel;
    private bankModel;
    private ledgerModel;
    private expenseModel;
    private incomeModel;
    private journalModel;
    private paymentModel;
    private saleInvoiceModel;
    private customerModel;
    private productModel;
    constructor(accountModel: Model<AccountDocument>, cashboxModel: Model<CashboxDocument>, bankModel: Model<BankAccountDocument>, ledgerModel: Model<LedgerEntryDocument>, expenseModel: Model<ExpenseDocument>, incomeModel: Model<IncomeDocument>, journalModel: Model<JournalEntryDocument>, paymentModel: Model<AccPaymentDocument>, saleInvoiceModel: Model<SaleInvoiceDocument>, customerModel: Model<CustomerDocument>, productModel: Model<ProductDocument>);
    onModuleInit(): Promise<void>;
    private nextNumber;
    ensureChartOfAccounts(): Promise<{
        seeded: boolean;
        count: number;
    }>;
    listAccounts(type?: string): Promise<(import("mongoose").Document<unknown, {}, AccountDocument, {}, import("mongoose").DefaultSchemaOptions> & Account & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createAccount(body: Partial<Account>): Promise<import("mongoose").Document<unknown, {}, AccountDocument, {}, import("mongoose").DefaultSchemaOptions> & Account & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateAccount(id: string, body: Partial<Account>): Promise<import("mongoose").Document<unknown, {}, AccountDocument, {}, import("mongoose").DefaultSchemaOptions> & Account & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    private accountByCode;
    postPurchaseInvoice(params: {
        invoiceId: string;
        invoiceNumber: string;
        totalAmount: number;
        supplier?: string;
        date?: Date;
    }): Promise<void>;
    postSaleInvoice(params: {
        invoiceId: string;
        invoiceNumber: string;
        totalAmount: number;
        totalCost: number;
        customerId?: string;
        payments: {
            cashAmount: number;
            cardAmount: number;
            checkAmount: number;
            creditAmount: number;
        };
        date?: Date;
    }): Promise<void>;
    private mapRefType;
    postOfficialInvoice(params: {
        invoiceId: string;
        invoiceNumber: string;
        finalAmount: number;
        vatAmount: number;
        taxAmount?: number;
        shippingCost?: number;
        customerName?: string;
        customerId?: string;
        date?: Date;
    }): Promise<void>;
    reverseByRef(refType: 'purchase_invoice' | 'sale_invoice' | 'official_invoice' | 'return' | 'inventory_adjustment' | 'withdrawal' | 'salary', refId: string, description: string): Promise<{
        reversed: number;
    }>;
    private postLedger;
    listLedger(filters: {
        accountId?: string;
        cashboxId?: string;
        bankAccountId?: string;
        customerId?: string;
        from?: string;
        to?: string;
        limit?: number;
    }): Promise<(import("mongoose").Document<unknown, {}, LedgerEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & LedgerEntry & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    listCashboxes(): Promise<(import("mongoose").Document<unknown, {}, CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & Cashbox & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createCashbox(body: {
        name: string;
        location?: string;
        openingBalance?: number;
        notes?: string;
    }): Promise<(import("mongoose").Document<unknown, {}, CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & Cashbox & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateCashbox(id: string, body: Partial<Cashbox>): Promise<import("mongoose").Document<unknown, {}, CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & Cashbox & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    closeCashbox(id: string): Promise<import("mongoose").Document<unknown, {}, CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & Cashbox & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    listBanks(): Promise<(import("mongoose").Document<unknown, {}, BankAccountDocument, {}, import("mongoose").DefaultSchemaOptions> & BankAccount & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createBank(body: {
        name: string;
        bankName: string;
        iban?: string;
        cardNumber?: string;
        accountNumber?: string;
        openingBalance?: number;
        notes?: string;
    }): Promise<(import("mongoose").Document<unknown, {}, BankAccountDocument, {}, import("mongoose").DefaultSchemaOptions> & BankAccount & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateBank(id: string, body: Partial<BankAccount>): Promise<import("mongoose").Document<unknown, {}, BankAccountDocument, {}, import("mongoose").DefaultSchemaOptions> & BankAccount & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    listExpenses(): Promise<(import("mongoose").Document<unknown, {}, ExpenseDocument, {}, import("mongoose").DefaultSchemaOptions> & Expense & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createExpense(body: {
        category: ExpenseCategory;
        amount: number;
        description?: string;
        cashboxId?: string;
        bankAccountId?: string;
        payee?: string;
        date?: string;
    }): Promise<import("mongoose").Document<unknown, {}, ExpenseDocument, {}, import("mongoose").DefaultSchemaOptions> & Expense & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    listIncomes(): Promise<(import("mongoose").Document<unknown, {}, IncomeDocument, {}, import("mongoose").DefaultSchemaOptions> & Income & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createIncome(body: {
        category: IncomeCategory;
        amount: number;
        description?: string;
        cashboxId?: string;
        bankAccountId?: string;
        customerId?: string;
        date?: string;
    }): Promise<import("mongoose").Document<unknown, {}, IncomeDocument, {}, import("mongoose").DefaultSchemaOptions> & Income & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    listPayments(kind?: string): Promise<(import("mongoose").Document<unknown, {}, AccPaymentDocument, {}, import("mongoose").DefaultSchemaOptions> & AccPayment & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createPayment(body: {
        kind: 'payment' | 'receipt';
        amount: number;
        method: PaymentMethodType;
        customerId?: string;
        partyName?: string;
        cashboxId?: string;
        bankAccountId?: string;
        saleInvoiceId?: string;
        description?: string;
        date?: string;
    }): Promise<import("mongoose").Document<unknown, {}, AccPaymentDocument, {}, import("mongoose").DefaultSchemaOptions> & AccPayment & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    listJournals(): Promise<(import("mongoose").Document<unknown, {}, JournalEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & JournalEntry & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createJournal(body: {
        description?: string;
        date?: string;
        lines: Array<{
            accountId: string;
            debit?: number;
            credit?: number;
            description?: string;
        }>;
        post?: boolean;
    }): Promise<import("mongoose").Document<unknown, {}, JournalEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & JournalEntry & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    postJournal(id: string): Promise<import("mongoose").Document<unknown, {}, JournalEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & JournalEntry & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    customerFinancial(customerId: string): Promise<{
        customer: import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        creditLimit: any;
        totalInvoiced: number;
        paidAmount: number;
        creditAmount: any;
        currentDebt: number;
        remainingBalance: number;
        purchaseHistory: (SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        paymentHistory: (import("mongoose").Document<unknown, {}, AccPaymentDocument, {}, import("mongoose").DefaultSchemaOptions> & AccPayment & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    dashboard(): Promise<{
        cashBalance: number;
        bankBalance: number;
        todaySales: any;
        todaySalesCount: any;
        todayIncome: any;
        todayExpenses: any;
        outstandingReceivables: any;
        outstandingReceivablesCount: any;
        outstandingPayables: number;
        inventoryValue: any;
        cashboxes: {
            _id: Types.ObjectId;
            name: string;
            currentBalance: number;
        }[];
        banks: {
            _id: Types.ObjectId;
            name: string;
            bankName: string;
            currentBalance: number;
        }[];
    }>;
    reports(from?: string, to?: string): Promise<{
        from: string;
        to: string;
        salesRevenue: any;
        salesProfit: any;
        expenses: any;
        otherIncome: any;
        netProfit: number;
        cashFlow: number;
        salesByDay: any[];
        expensesByCategory: any[];
        topCustomers: any[];
        outstandingInvoices: (SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
}
