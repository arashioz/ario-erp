import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { SalesPlansService } from './sales-plans.service';
import { CreateSalesPlanDto, UpdateSalesPlanDto } from './dto/sales-plan.dto';

@Controller('sales-plans')
export class SalesPlansController {
  constructor(private readonly salesPlansService: SalesPlansService) {}

  @Post()
  create(@Body() dto: CreateSalesPlanDto) {
    return this.salesPlansService.create(dto);
  }

  @Get()
  findAll(@Query('active') active?: string) {
    return this.salesPlansService.findAll(active === 'true');
  }

  @Get('suggestions')
  suggestions(@Query('customerId') customerId?: string) {
    return this.salesPlansService.suggestPlans(customerId);
  }

  @Post('suggestions/accept')
  acceptSuggestion(@Body() dto: CreateSalesPlanDto) {
    return this.salesPlansService.acceptSuggestion(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.salesPlansService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSalesPlanDto) {
    return this.salesPlansService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.salesPlansService.remove(id);
  }
}
