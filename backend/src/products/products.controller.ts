import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import {
  ApplyPricingDto,
  CreateProductDto,
  ReorderProductsDto,
  UpdateProductDto,
} from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('category') category?: string,
    @Query('lowStock') lowStock?: string,
  ) {
    const isLowStock = lowStock === 'true';
    return this.productsService.findAll(search, category, isLowStock);
  }

  @Get('low-stock')
  getLowStock() {
    return this.productsService.getLowStock();
  }

  @Post('reorder')
  reorder(@Body() dto: ReorderProductsDto) {
    return this.productsService.reorder(dto);
  }

  @Post('apply-pricing')
  applyPricing(@Body() dto: ApplyPricingDto) {
    return this.productsService.applyPricing(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Post(':id/use-last-purchase-price')
  useLastPurchasePrice(@Param('id') id: string) {
    return this.productsService.useLastPurchasePrice(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
