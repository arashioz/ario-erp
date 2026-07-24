import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';

@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliers: SuppliersService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.suppliers.findAll(search);
  }

  @Get('balances')
  listWithBalances() {
    return this.suppliers.listWithBalances();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.suppliers.findOne(id);
  }

  @Get(':id/financial')
  financial(@Param('id') id: string) {
    return this.suppliers.financial(id);
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.suppliers.create(body as any);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.suppliers.update(id, body as any);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.suppliers.remove(id);
  }
}
