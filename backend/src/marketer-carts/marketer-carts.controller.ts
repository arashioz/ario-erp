import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { MarketerCartsService } from './marketer-carts.service';
import { UpsertMarketerCartDto } from './dto/upsert-marketer-cart.dto';
import { MarketerCartStatus } from './marketer-cart.schema';

@Controller('marketer-carts')
export class MarketerCartsController {
  constructor(private readonly marketerCartsService: MarketerCartsService) {}

  @Post('upsert')
  upsert(@Body() dto: UpsertMarketerCartDto) {
    return this.marketerCartsService.upsert(dto);
  }

  @Get()
  findAll(
    @Query('marketerId') marketerId?: string,
    @Query('customerPhone') customerPhone?: string,
    @Query('status') status?: MarketerCartStatus,
  ) {
    return this.marketerCartsService.findAll({ marketerId, customerPhone, status });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.marketerCartsService.findOne(id);
  }

  @Post(':id/convert')
  async convert(@Param('id') id: string) {
    const cart = await this.marketerCartsService.findOne(id);
    cart.status = MarketerCartStatus.CONVERTED;
    cart.lastActivityAt = new Date();
    return cart.save();
  }
}
