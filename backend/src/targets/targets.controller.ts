import { Controller, Get, Post, Body, Query, Delete, Param } from '@nestjs/common';
import { TargetsService } from './targets.service';
import { UpsertTargetDto } from './dto/upsert-target.dto';

@Controller('targets')
export class TargetsController {
  constructor(private readonly targetsService: TargetsService) {}

  @Post()
  upsert(@Body() dto: UpsertTargetDto) {
    return this.targetsService.upsert(dto);
  }

  @Get()
  findAll(@Query('year') year?: string) {
    return this.targetsService.findAll(year ? Number(year) : undefined);
  }

  @Get('progress')
  progress(@Query('year') year?: string, @Query('month') month?: string) {
    return this.targetsService.getProgress(
      year ? Number(year) : undefined,
      month ? Number(month) : undefined,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.targetsService.remove(id);
  }
}
