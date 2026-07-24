import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';
import {
  ApplyPricingDto,
  CreateProductDto,
  ReorderProductsDto,
  UpdateProductDto,
} from './dto/create-product.dto';
import { roundTo1000 } from '../common/money.util';

export type PurchaseCostMode = 'weighted' | 'last';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const { stock: _ignored, ...rest } = createProductDto as CreateProductDto & { stock?: number };
    const maxOrder = await this.productModel
      .findOne()
      .sort({ sortOrder: -1 })
      .select('sortOrder')
      .lean()
      .exec();
    const nextOrder =
      rest.sortOrder != null ? rest.sortOrder : (Number(maxOrder?.sortOrder) || 0) + 10;
    const product = new this.productModel({ ...rest, stock: 0, sortOrder: nextOrder });
    return product.save();
  }

  async findAll(search?: string, category?: string, lowStock?: boolean) {
    const query: any = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { barcode: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      query.category = category;
    }

    if (lowStock) {
      query.$expr = { $lte: ['$stock', '$minStock'] };
    }

    return this.productModel
      .find(query)
      .populate('category', 'name')
      .sort({ sortOrder: 1, createdAt: -1 })
      .exec();
  }

  async reorder(dto: ReorderProductsDto) {
    if (!dto?.items?.length) throw new BadRequestException('لیست ترتیب خالی است');
    const ops = dto.items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { $set: { sortOrder: Number(item.sortOrder) || 0 } },
      },
    }));
    await this.productModel.bulkWrite(ops);
    return { success: true, updated: ops.length };
  }

  /**
   * اعمال درصد سود/قیمت‌دهی روی همه محصولات (یا فقط آن‌هایی که درصد ندارند)
   */
  async applyPricing(dto: ApplyPricingDto) {
    const wholesalePct = Number(dto.wholesalePercentage);
    const retailPct = Number(dto.retailPercentage);
    const supermarketPct = Number(dto.supermarketPercentage);
    const hasWholesale = Number.isFinite(wholesalePct);
    const hasRetail = Number.isFinite(retailPct);
    const hasSupermarket = Number.isFinite(supermarketPct);
    if (!hasWholesale && !hasRetail && !hasSupermarket) {
      throw new BadRequestException('حداقل یک درصد قیمت‌دهی لازم است');
    }

    const products = await this.productModel.find().exec();
    let updated = 0;
    for (const p of products) {
      let changed = false;
      const base = Number(p.purchasePrice) || 0;

      if (hasWholesale) {
        const empty = !(Number(p.wholesalePercentage) > 0) && !(Number(p.wholesalePrice) > 0);
        if (!dto.onlyEmpty || empty) {
          p.wholesalePercentage = wholesalePct;
          if (dto.recalcFixedPrices !== false && base > 0) {
            p.wholesalePrice = roundTo1000(base * (1 + wholesalePct / 100));
          }
          changed = true;
        }
      }
      if (hasRetail) {
        const empty = !(Number(p.retailPercentage) > 0) && !(Number(p.retailPrice) > 0);
        if (!dto.onlyEmpty || empty) {
          p.retailPercentage = retailPct;
          if (dto.recalcFixedPrices !== false && base > 0) {
            p.retailPrice = roundTo1000(base * (1 + retailPct / 100));
          }
          changed = true;
        }
      }
      if (hasSupermarket) {
        const empty =
          !(Number(p.supermarketPercentage) > 0) && !(Number(p.supermarketPrice) > 0);
        if (!dto.onlyEmpty || empty) {
          p.supermarketPercentage = supermarketPct;
          if (dto.recalcFixedPrices !== false && base > 0) {
            p.supermarketPrice = roundTo1000(base * (1 + supermarketPct / 100));
          }
          changed = true;
        }
      }
      if (changed) {
        await p.save();
        updated += 1;
      }
    }
    return { success: true, updated, total: products.length };
  }

  async findOne(id: string) {
    const product = await this.productModel.findById(id).populate('category', 'name').exec();
    if (!product) throw new NotFoundException('محصول یافت نشد');
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const { stock: _stock, ...safe } = updateProductDto as UpdateProductDto & { stock?: number };
    const product = await this.productModel
      .findByIdAndUpdate(id, safe, { new: true })
      .populate('category', 'name')
      .exec();
    if (!product) throw new NotFoundException('محصول یافت نشد');
    return product;
  }

  async remove(id: string) {
    const product = await this.productModel.findByIdAndDelete(id).exec();
    if (!product) throw new NotFoundException('محصول یافت نشد');
    return product;
  }

  async updateStock(id: string, quantity: number, type: 'add' | 'subtract') {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('محصول یافت نشد');

    if (type === 'add') {
      product.stock += quantity;
    } else {
      if (product.stock < quantity) {
        throw new NotFoundException('موجودی کافی نیست');
      }
      product.stock -= quantity;
    }

    return product.save();
  }

  /**
   * ورود کالا از فاکتور خرید:
   * - weighted (پیش‌فرض): میانگین موزون موجودی فعلی + خرید جدید
   * - last: قیمت این خرید جایگزین قیمت پایه می‌شود
   * همیشه lastPurchasePrice با قیمت همین خرید به‌روز می‌شود.
   */
  async receivePurchase(
    id: string,
    quantity: number,
    unitPrice: number,
    costMode: PurchaseCostMode = 'weighted',
  ) {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('محصول یافت نشد');
    if (!(quantity > 0)) throw new BadRequestException('تعداد نامعتبر');
    if (unitPrice < 0) throw new BadRequestException('قیمت نامعتبر');

    const oldStock = Number(product.stock) || 0;
    const oldPrice = Number(product.purchasePrice) || 0;
    let newPrice: number;

    if (costMode === 'last' || oldStock <= 0) {
      newPrice = Math.round(unitPrice);
    } else {
      newPrice = Math.round(
        (oldStock * oldPrice + quantity * unitPrice) / (oldStock + quantity),
      );
    }

    product.stock = oldStock + quantity;
    product.purchasePrice = newPrice;
    product.lastPurchasePrice = Math.round(unitPrice);
    return product.save();
  }

  /** اعمال سریع آخرین قیمت خرید به‌عنوان قیمت پایه (میانگین را نادیده می‌گیرد) */
  async useLastPurchasePrice(id: string) {
    const product = await this.productModel.findById(id).exec();
    if (!product) throw new NotFoundException('محصول یافت نشد');
    const last = Number(product.lastPurchasePrice);
    if (!(last > 0)) {
      throw new BadRequestException('هنوز فاکتور خریدی برای این محصول ثبت نشده');
    }
    product.purchasePrice = last;
    return product.save();
  }

  async getLowStock() {
    return this.productModel
      .find({ $expr: { $lte: ['$stock', '$minStock'] } })
      .populate('category', 'name')
      .sort({ stock: 1 })
      .exec();
  }
}
