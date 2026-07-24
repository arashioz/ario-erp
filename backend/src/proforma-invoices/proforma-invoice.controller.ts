import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProformaInvoicesService } from './proforma-invoice.service';
import {
  ChangeProformaStatusDto,
  CreateProformaDto,
  UpdateProformaDto,
} from './dto/proforma.dto';

@ApiTags('Proforma Invoices')
@Controller('proforma-invoices')
export class ProformaInvoicesController {
  constructor(private readonly service: ProformaInvoicesService) {}

  @Post()
  @ApiOperation({ summary: 'Create proforma invoice' })
  create(@Body() dto: CreateProformaDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List proforma invoices' })
  findAll(@Query('status') status?: string) {
    return this.service.findAll(status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get proforma invoice' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update proforma invoice' })
  update(@Param('id') id: string, @Body() dto: UpdateProformaDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Change proforma status' })
  changeStatus(@Param('id') id: string, @Body() dto: ChangeProformaStatusDto) {
    return this.service.changeStatus(id, dto);
  }

  @Post(':id/convert')
  @ApiOperation({ summary: 'Convert proforma to official invoice' })
  convert(@Param('id') id: string) {
    return this.service.convertToOfficial(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft-delete proforma' })
  remove(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
