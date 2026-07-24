import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { FestivalsService } from './festivals.service';
import { CreateFestivalDto, UpdateFestivalDto } from './dto/festival.dto';

@Controller('festivals')
export class FestivalsController {
  constructor(private readonly festivalsService: FestivalsService) {}

  @Post()
  create(@Body() dto: CreateFestivalDto) {
    return this.festivalsService.create(dto);
  }

  @Get()
  findAll(@Query('active') active?: string, @Query('current') current?: string) {
    return this.festivalsService.findAll({
      activeOnly: active === 'true',
      currentOnly: current === 'true',
    });
  }

  @Get('active')
  active(@Query('customerType') customerType?: 'retail' | 'wholesale') {
    return this.festivalsService.getActiveAt(new Date(), customerType);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.festivalsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateFestivalDto) {
    return this.festivalsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.festivalsService.remove(id);
  }
}
