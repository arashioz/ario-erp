import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CustomerGradingService } from './customer-grading.service';
import { CreateCustomerDto, UpdateCustomerDto } from './dto/create-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly customersService: CustomersService,
    private readonly customerGradingService: CustomerGradingService,
  ) {}

  @Post()
  create(@Body() createCustomerDto: CreateCustomerDto) {
    return this.customersService.create(createCustomerDto);
  }

  @Post('register-wholesale')
  registerWholesale(
    @Body()
    body: {
      phone: string;
      name?: string;
      company?: string;
      city?: string;
      address?: string;
      notes?: string;
    },
  ) {
    return this.customersService.registerWholesale(body);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.customersService.findAll(search);
  }

  @Get('by-phone/:phone')
  findByPhone(@Param('phone') phone: string) {
    return this.customersService.findByPhone(phone);
  }

  @Post('recalculate-grades')
  recalculateAllGrades() {
    return this.customerGradingService.recalculateAll();
  }

  @Post(':id/recalculate-grade')
  recalculateGrade(@Param('id') id: string) {
    return this.customerGradingService.recalculateCustomer(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.customersService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCustomerDto: UpdateCustomerDto) {
    return this.customersService.update(id, updateCustomerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.customersService.remove(id);
  }
}
