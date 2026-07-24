import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { RemindersService } from './reminders.service';

@Controller('reminders')
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @Get('dashboard')
  dashboard(@Query('days') days?: string) {
    return this.remindersService.dashboard(days ? Number(days) : 7);
  }

  @Get()
  list(@Query('includeDone') includeDone?: string) {
    return this.remindersService.list(includeDone === 'true');
  }

  @Post()
  create(
    @Body()
    body: {
      title: string;
      body?: string;
      remindAt: string;
      customerId?: string;
      customerName?: string;
      customerPhone?: string;
      kind?: string;
    },
  ) {
    return this.remindersService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    body: Partial<{
      title: string;
      body: string;
      remindAt: string;
      done: boolean;
      kind: string;
    }>,
  ) {
    return this.remindersService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.remindersService.remove(id);
  }
}
