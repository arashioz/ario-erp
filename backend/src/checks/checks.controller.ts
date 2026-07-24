import { Controller, Get, Post, Body, Param, Patch, Delete, Query } from '@nestjs/common';
import { ChecksService } from './checks.service';
import { CreateCheckDto, UpdateCheckDto } from './dto/create-check.dto';

@Controller('checks')
export class ChecksController {
  constructor(private readonly checksService: ChecksService) {}

  @Post()
  create(@Body() dto: CreateCheckDto) {
    return this.checksService.create(dto);
  }

  @Get()
  findAll(@Query('status') status?: string) {
    return this.checksService.findAll(status);
  }

  @Get('reminders')
  reminders(@Query('days') days?: string) {
    return this.checksService.getReminders(days ? Number(days) : 7);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.checksService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateCheckDto) {
    return this.checksService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.checksService.remove(id);
  }
}
