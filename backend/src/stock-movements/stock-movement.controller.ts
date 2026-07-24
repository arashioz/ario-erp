import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { StockMovementsService } from './stock-movement.service';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';

@Controller('stock-movements')
export class StockMovementsController {
  constructor(private readonly stockMovementsService: StockMovementsService) {}

  @Post()
  create(@Body() createStockMovementDto: CreateStockMovementDto) {
    return this.stockMovementsService.create(createStockMovementDto);
  }

  @Get()
  findAll(
    @Query('product') product?: string,
    @Query('warehouse') warehouse?: string,
    @Query('type') type?: string,
  ) {
    return this.stockMovementsService.findAll(product, warehouse, type);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.stockMovementsService.findOne(id);
  }
}
