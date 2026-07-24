import { Controller, Get, Post, Body, Param, Query, Delete, Patch, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SaleInvoicesService } from './sale-invoice.service';
import { CreateSaleInvoiceDto, UpdateSaleInvoiceDto } from './dto/create-sale-invoice.dto';

@Controller('sale-invoices')
export class SaleInvoicesController {
  constructor(private readonly saleInvoicesService: SaleInvoicesService) {}

  @Post()
  create(@Body() createSaleInvoiceDto: CreateSaleInvoiceDto) {
    return this.saleInvoicesService.create(createSaleInvoiceDto);
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('saleType') saleType?: string,
    @Query('marketer') marketer?: string,
  ) {
    return this.saleInvoicesService.findAll(search, saleType, marketer);
  }

  @Get('payment-reminders')
  paymentReminders(@Query('days') days?: string) {
    return this.saleInvoicesService.paymentReminders(days ? Number(days) : 7);
  }

  @Get(':id/pdf')
  async pdf(@Param('id') id: string, @Res() res: Response) {
    const { buffer, filename } = await this.saleInvoicesService.generatePdf(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(buffer);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.saleInvoicesService.findOne(id);
  }

  @Patch(':id/mark-paid')
  markPaid(@Param('id') id: string) {
    return this.saleInvoicesService.markPaid(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSaleInvoiceDto) {
    return this.saleInvoicesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Body() body: { password?: string }) {
    return this.saleInvoicesService.remove(id, body?.password);
  }
}
