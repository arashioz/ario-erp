import { Controller, Get, Param, Query } from '@nestjs/common';
import { StatsService } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('dashboard')
  getDashboardStats() {
    return this.statsService.getDashboardStats();
  }

  @Get('accounting')
  getAccounting(@Query('from') from?: string, @Query('to') to?: string) {
    return this.statsService.getAccounting(from, to);
  }

  @Get('marketers')
  getMarketerStats(@Query('marketerId') marketerId?: string) {
    return this.statsService.getMarketerStats(marketerId);
  }

  @Get('tonnage')
  getTonnageSales(@Query('from') from?: string, @Query('to') to?: string) {
    return this.statsService.getTonnageSales(from, to);
  }

  @Get('customer-analytics/:id')
  getCustomerAnalytics(@Param('id') id: string) {
    return this.statsService.getCustomerAnalytics(id);
  }

  @Get('customer/:phone')
  getCustomerInvoices(@Param('phone') phone: string) {
    return this.statsService.getCustomerInvoices(phone);
  }
}
