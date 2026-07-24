import { Controller, Get, Post, Body, Param, Query, Delete, Patch } from '@nestjs/common';
import { PurchaseInvoicesService } from './purchase-invoice.service';
import { CreatePurchaseInvoiceDto } from './dto/create-purchase-invoice.dto';
import { UpdatePurchaseInvoiceDto } from './dto/update-purchase-invoice.dto';

@Controller('purchase-invoices')
export class PurchaseInvoicesController {
  constructor(private readonly purchaseInvoicesService: PurchaseInvoicesService) {}

  @Post()
  create(@Body() createPurchaseInvoiceDto: CreatePurchaseInvoiceDto) {
    return this.purchaseInvoicesService.create(createPurchaseInvoiceDto);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.purchaseInvoicesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchaseInvoicesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePurchaseInvoiceDto) {
    return this.purchaseInvoicesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Body() body: { password?: string }) {
    return this.purchaseInvoicesService.remove(id, body?.password);
  }
}
