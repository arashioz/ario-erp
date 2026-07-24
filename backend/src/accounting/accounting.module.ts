import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AccountingService } from './accounting.service';
import { AccountingController } from './accounting.controller';
import { Account, AccountSchema } from './schemas/account.schema';
import { Cashbox, CashboxSchema } from './schemas/cashbox.schema';
import { BankAccount, BankAccountSchema } from './schemas/bank-account.schema';
import { LedgerEntry, LedgerEntrySchema } from './schemas/ledger-entry.schema';
import { Expense, ExpenseSchema } from './schemas/expense.schema';
import { Income, IncomeSchema } from './schemas/income.schema';
import { JournalEntry, JournalEntrySchema } from './schemas/journal-entry.schema';
import { AccPayment, AccPaymentSchema } from './schemas/payment.schema';
import { SaleInvoice, SaleInvoiceSchema } from '../invoices/sale/sale-invoice.schema';
import { PurchaseInvoice, PurchaseInvoiceSchema } from '../invoices/purchase/purchase-invoice.schema';
import { Customer, CustomerSchema } from '../customers/customer.schema';
import { Product, ProductSchema } from '../products/product.schema';
import { Supplier, SupplierSchema } from '../suppliers/supplier.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Account.name, schema: AccountSchema },
      { name: Cashbox.name, schema: CashboxSchema },
      { name: BankAccount.name, schema: BankAccountSchema },
      { name: LedgerEntry.name, schema: LedgerEntrySchema },
      { name: Expense.name, schema: ExpenseSchema },
      { name: Income.name, schema: IncomeSchema },
      { name: JournalEntry.name, schema: JournalEntrySchema },
      { name: AccPayment.name, schema: AccPaymentSchema },
      { name: SaleInvoice.name, schema: SaleInvoiceSchema },
      { name: PurchaseInvoice.name, schema: PurchaseInvoiceSchema },
      { name: Customer.name, schema: CustomerSchema },
      { name: Product.name, schema: ProductSchema },
      { name: Supplier.name, schema: SupplierSchema },
    ]),
  ],
  controllers: [AccountingController],
  providers: [AccountingService],
  exports: [AccountingService],
})
export class AccountingModule {}
