import { AccountingService } from './accounting.service';
export declare class AccountingController {
    private readonly accounting;
    constructor(accounting: AccountingService);
    seed(): Promise<{
        seeded: boolean;
        count: number;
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
            _id: import("mongoose").Types.ObjectId;
            name: string;
            currentBalance: number;
        }[];
        banks: {
            _id: import("mongoose").Types.ObjectId;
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
        outstandingInvoices: (import("../invoices/sale/sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    accounts(type?: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/account.schema").AccountDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/account.schema").Account & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createAccount(body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/account.schema").AccountDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/account.schema").Account & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateAccount(id: string, body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/account.schema").AccountDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/account.schema").Account & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    ledger(accountId?: string, cashboxId?: string, bankAccountId?: string, customerId?: string, from?: string, to?: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/ledger-entry.schema").LedgerEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ledger-entry.schema").LedgerEntry & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    cashboxes(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/cashbox.schema").CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/cashbox.schema").Cashbox & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createCashbox(body: Record<string, unknown>): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/cashbox.schema").CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/cashbox.schema").Cashbox & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateCashbox(id: string, body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cashbox.schema").CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/cashbox.schema").Cashbox & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    closeCashbox(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cashbox.schema").CashboxDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/cashbox.schema").Cashbox & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    banks(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/bank-account.schema").BankAccountDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/bank-account.schema").BankAccount & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createBank(body: Record<string, unknown>): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/bank-account.schema").BankAccountDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/bank-account.schema").BankAccount & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateBank(id: string, body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/bank-account.schema").BankAccountDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/bank-account.schema").BankAccount & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    expenses(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/expense.schema").ExpenseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/expense.schema").Expense & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createExpense(body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/expense.schema").ExpenseDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/expense.schema").Expense & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    income(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/income.schema").IncomeDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/income.schema").Income & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createIncome(body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/income.schema").IncomeDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/income.schema").Income & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    payments(kind?: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/payment.schema").AccPaymentDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/payment.schema").AccPayment & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createPayment(body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/payment.schema").AccPaymentDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/payment.schema").AccPayment & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    journals(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/journal-entry.schema").JournalEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/journal-entry.schema").JournalEntry & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createJournal(body: Record<string, unknown>): Promise<import("mongoose").Document<unknown, {}, import("./schemas/journal-entry.schema").JournalEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/journal-entry.schema").JournalEntry & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    postJournal(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/journal-entry.schema").JournalEntryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/journal-entry.schema").JournalEntry & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    customerFinancial(id: string): Promise<{
        customer: import("mongoose").Document<unknown, {}, import("../customers/customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../customers/customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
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
        purchaseHistory: (import("../invoices/sale/sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        paymentHistory: (import("mongoose").Document<unknown, {}, import("./schemas/payment.schema").AccPaymentDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/payment.schema").AccPayment & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
}
