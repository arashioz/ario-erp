import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OfficialInvoicesService } from './official-invoice.service';
import {
  ChangeOfficialStatusDto,
  CreateOfficialInvoiceDto,
  UpdateOfficialInvoiceDto,
} from './dto/official-invoice.dto';

@ApiTags('Official Invoices')
@Controller('official-invoices')
export class OfficialInvoicesController {
  constructor(private readonly service: OfficialInvoicesService) {}

  private meta(req: Request) {
    return {
      ip: (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.ip,
      actorName: (req.headers['x-actor-name'] as string) || undefined,
      actorId: (req.headers['x-actor-id'] as string) || undefined,
    };
  }

  @Post()
  @ApiOperation({ summary: 'Create official invoice (draft)' })
  create(@Body() dto: CreateOfficialInvoiceDto, @Req() req: Request) {
    return this.service.create(dto, this.meta(req));
  }

  @Get()
  @ApiOperation({ summary: 'List official invoices' })
  findAll(
    @Query('status') status?: string,
    @Query('search') search?: string,
    @Query('fiscalYear') fiscalYear?: string,
  ) {
    return this.service.findAll({ status, search, fiscalYear });
  }

  @Get('reports/tax')
  @ApiOperation({ summary: 'VAT/tax report from official invoices' })
  taxReport(@Query('from') from?: string, @Query('to') to?: string) {
    return this.service.taxReport(from ? new Date(from) : undefined, to ? new Date(to) : undefined);
  }

  @Get(':id/pdf')
  @ApiOperation({ summary: 'Download official invoice PDF' })
  async pdf(@Param('id') id: string, @Res() res: Response) {
    const { buffer, filename } = await this.service.generatePdf(id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(buffer);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get official invoice' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update draft/pending official invoice' })
  update(@Param('id') id: string, @Body() dto: UpdateOfficialInvoiceDto, @Req() req: Request) {
    return this.service.update(id, dto, this.meta(req));
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Change official invoice status' })
  changeStatus(@Param('id') id: string, @Body() dto: ChangeOfficialStatusDto, @Req() req: Request) {
    return this.service.changeStatus(id, dto, this.meta(req));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft-delete official invoice' })
  remove(@Param('id') id: string, @Body() body: { password?: string }, @Req() req: Request) {
    return this.service.softDelete(id, body?.password, this.meta(req));
  }
}
