import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MarketersService } from './marketers.service';
import { CreateMarketerDto, LoginMarketerDto } from './dto/create-marketer.dto';

@Controller('marketers')
export class MarketersController {
  constructor(private readonly marketersService: MarketersService) {}

  @Post()
  create(@Body() createMarketerDto: CreateMarketerDto) {
    return this.marketersService.create(createMarketerDto);
  }

  @Post('login')
  login(@Body() loginMarketerDto: LoginMarketerDto) {
    return this.marketersService.login(loginMarketerDto);
  }

  @Get()
  findAll() {
    return this.marketersService.findAll();
  }

  @Get('phone/:phone')
  findByPhone(@Param('phone') phone: string) {
    return this.marketersService.findByPhone(phone);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.marketersService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: Partial<CreateMarketerDto>) {
    return this.marketersService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.marketersService.remove(id);
  }
}
