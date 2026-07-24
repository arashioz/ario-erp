import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { AccountingService } from './accounting.service';

@Controller('accounting')
export class AccountingController {
  constructor(private readonly accounting: AccountingService) {}

  @Post('seed')
  seed() {
    return this.accounting.ensureChartOfAccounts();
  }

  @Get('dashboard')
  dashboard() {
    return this.accounting.dashboard();
  }

  @Get('reports')
  reports(@Query('from') from?: string, @Query('to') to?: string) {
    return this.accounting.reports(from, to);
  }

  // Accounts
  @Get('accounts')
  accounts(@Query('type') type?: string) {
    return this.accounting.listAccounts(type);
  }

  @Post('accounts')
  createAccount(@Body() body: Record<string, unknown>) {
    return this.accounting.createAccount(body as any);
  }

  @Patch('accounts/:id')
  updateAccount(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.accounting.updateAccount(id, body as any);
  }

  // Ledger
  @Get('ledger')
  ledger(
    @Query('accountId') accountId?: string,
    @Query('cashboxId') cashboxId?: string,
    @Query('bankAccountId') bankAccountId?: string,
    @Query('customerId') customerId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.accounting.listLedger({
      accountId,
      cashboxId,
      bankAccountId,
      customerId,
      from,
      to,
    });
  }

  // Cashboxes
  @Get('cashboxes')
  cashboxes() {
    return this.accounting.listCashboxes();
  }

  @Post('cashboxes')
  createCashbox(@Body() body: Record<string, unknown>) {
    return this.accounting.createCashbox(body as any);
  }

  @Patch('cashboxes/:id')
  updateCashbox(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.accounting.updateCashbox(id, body as any);
  }

  @Post('cashboxes/:id/close')
  closeCashbox(@Param('id') id: string) {
    return this.accounting.closeCashbox(id);
  }

  // Banks
  @Get('banks')
  banks() {
    return this.accounting.listBanks();
  }

  @Post('banks')
  createBank(@Body() body: Record<string, unknown>) {
    return this.accounting.createBank(body as any);
  }

  @Patch('banks/:id')
  updateBank(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.accounting.updateBank(id, body as any);
  }

  // Expenses
  @Get('expenses')
  expenses() {
    return this.accounting.listExpenses();
  }

  @Post('expenses')
  createExpense(@Body() body: Record<string, unknown>) {
    return this.accounting.createExpense(body as any);
  }

  // Income
  @Get('income')
  income() {
    return this.accounting.listIncomes();
  }

  @Post('income')
  createIncome(@Body() body: Record<string, unknown>) {
    return this.accounting.createIncome(body as any);
  }

  // Payments / Receipts
  @Get('payments')
  payments(@Query('kind') kind?: string) {
    return this.accounting.listPayments(kind);
  }

  @Post('payments')
  createPayment(@Body() body: Record<string, unknown>) {
    return this.accounting.createPayment(body as any);
  }

  // Journal
  @Get('journals')
  journals() {
    return this.accounting.listJournals();
  }

  @Post('journals')
  createJournal(@Body() body: Record<string, unknown>) {
    return this.accounting.createJournal(body as any);
  }

  @Post('journals/:id/post')
  postJournal(@Param('id') id: string) {
    return this.accounting.postJournal(id);
  }

  // Customer financial
  @Get('customers/:id/financial')
  customerFinancial(@Param('id') id: string) {
    return this.accounting.customerFinancial(id);
  }
}
