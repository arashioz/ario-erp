import { Controller, Get, Post, Body, Param, Query, Patch, Delete } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Get()
  findAll(@Query('search') search?: string, @Query('source') source?: string) {
    return this.ordersService.findAll(search, source);
  }

  @Get('payment-reminders')
  paymentReminders(@Query('days') days?: string) {
    return this.ordersService.paymentReminders(days ? Number(days) : 7);
  }

  @Get('phone/:phone')
  findByPhone(@Param('phone') phone: string) {
    return this.ordersService.findByPhone(phone);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Post(':id/convert-to-invoice')
  convertToInvoice(@Param('id') id: string) {
    return this.ordersService.convertToInvoice(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateOrderDto) {
    return this.ordersService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Body() body: { password?: string }) {
    return this.ordersService.remove(id, body?.password);
  }
}
