import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { StockMovement, StockMovementDocument, MovementType } from './stock-movement.schema';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class StockMovementsService {
  constructor(
    @InjectModel(StockMovement.name) private stockMovementModel: Model<StockMovementDocument>,
    private productsService: ProductsService,
  ) {}

  async create(createStockMovementDto: CreateStockMovementDto) {
    const { product, type, quantity, warehouse, referenceId, note } = createStockMovementDto;

    const productDoc = await this.productsService.findOne(product);

    let remainingStock = productDoc.stock;
    if (type === MovementType.PURCHASE || type === MovementType.RETURN) {
      remainingStock += quantity;
    } else if (type === MovementType.SALE || type === MovementType.TRANSFER) {
      if (productDoc.stock < quantity) {
        throw new BadRequestException('موجودی کافی نیست');
      }
      remainingStock -= quantity;
    } else if (type === MovementType.ADJUSTMENT) {
      remainingStock = quantity;
    }

    const stockDiff = remainingStock - productDoc.stock;
    if (stockDiff > 0) {
      await this.productsService.updateStock(product, stockDiff, 'add');
    } else if (stockDiff < 0) {
      await this.productsService.updateStock(product, Math.abs(stockDiff), 'subtract');
    }

    const movement = new this.stockMovementModel({
      product,
      type,
      quantity,
      remainingStock,
      warehouse,
      referenceId,
      note,
    });

    return movement.save();
  }

  async findAll(product?: string, warehouse?: string, type?: string) {
    const query: any = {};
    if (product) query.product = product;
    if (warehouse) query.warehouse = warehouse;
    if (type) query.type = type;

    return this.stockMovementModel
      .find(query)
      .populate('product', 'name')
      .populate('warehouse', 'name')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string) {
    const movement = await this.stockMovementModel.findById(id).populate('product', 'name').populate('warehouse', 'name').exec();
    if (!movement) throw new NotFoundException('حرکتی انبار یافت نشد');
    return movement;
  }
}
