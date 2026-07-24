import { Body, Controller, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { TaxService } from './tax.service';
import { CalculateTaxDto, CreateFiscalYearDto, UpdateTaxSettingsDto } from './dto/tax.dto';

@ApiTags('Tax')
@Controller('tax')
export class TaxController {
  constructor(private readonly taxService: TaxService) {}

  @Get('settings')
  @ApiOperation({ summary: 'Get tax settings' })
  getSettings() {
    return this.taxService.getSettings();
  }

  @Put('settings')
  @ApiOperation({ summary: 'Update tax settings' })
  updateSettings(@Body() dto: UpdateTaxSettingsDto) {
    return this.taxService.updateSettings(dto);
  }

  @Post('calculate')
  @ApiOperation({ summary: 'Calculate VAT/tax breakdown' })
  calculate(@Body() dto: CalculateTaxDto) {
    return this.taxService.calculateWithSettings(dto);
  }

  @Get('fiscal-years')
  @ApiOperation({ summary: 'List fiscal years' })
  listFiscalYears() {
    return this.taxService.listFiscalYears();
  }

  @Get('fiscal-years/current')
  @ApiOperation({ summary: 'Get current fiscal year' })
  currentFiscalYear() {
    return this.taxService.getCurrentFiscalYear();
  }

  @Post('fiscal-years')
  @ApiOperation({ summary: 'Create fiscal year' })
  createFiscalYear(@Body() dto: CreateFiscalYearDto) {
    return this.taxService.createFiscalYear(dto);
  }

  @Patch('fiscal-years/:id/current')
  @ApiOperation({ summary: 'Set fiscal year as current' })
  setCurrent(@Param('id') id: string) {
    return this.taxService.setCurrentFiscalYear(id);
  }

  @Patch('fiscal-years/:id/close')
  @ApiOperation({ summary: 'Close fiscal year' })
  close(@Param('id') id: string) {
    return this.taxService.closeFiscalYear(id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Tax history log' })
  history(@Query('limit') limit?: string) {
    return this.taxService.history(limit ? Number(limit) : 50);
  }

  @Get('reports/summary')
  @ApiOperation({ summary: 'Tax report summary placeholder (wired to invoices)' })
  report(@Query('from') from?: string, @Query('to') to?: string) {
    return this.taxService.taxReportSummary(
      from ? new Date(from) : undefined,
      to ? new Date(to) : undefined,
    );
  }
}
