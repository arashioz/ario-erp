import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  MarketerCart,
  MarketerCartDocument,
  MarketerCartStatus,
} from './marketer-cart.schema';
import { UpsertMarketerCartDto } from './dto/upsert-marketer-cart.dto';

@Injectable()
export class MarketerCartsService {
  constructor(
    @InjectModel(MarketerCart.name)
    private cartModel: Model<MarketerCartDocument>,
  ) {}

  async upsert(dto: UpsertMarketerCartDto) {
    if (dto.status === MarketerCartStatus.CONVERTED) {
      await this.markConverted(dto.marketerId, dto.customerPhone);
      return { success: true };
    }

    const phone = dto.customerPhone?.trim();
    const hasItems = (dto.items || []).length > 0;

    if (!hasItems && !phone) {
      return null;
    }

    const filter: Record<string, unknown> = {
      marketer: new Types.ObjectId(dto.marketerId),
      status: MarketerCartStatus.ACTIVE,
    };
    if (phone) filter.customerPhone = phone;

    const payload = {
      marketer: new Types.ObjectId(dto.marketerId),
      customerPhone: phone,
      customerName: dto.customerName?.trim(),
      customer: dto.customerId ? new Types.ObjectId(dto.customerId) : undefined,
      saleType: dto.saleType || 'wholesale',
      items: (dto.items || []).map((it) => ({
        productId: new Types.ObjectId(it.productId),
        productName: it.productName,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        image: it.image,
      })),
      totalAmount: dto.totalAmount || 0,
      notes: dto.notes,
      address: dto.address,
      coords: dto.coords,
      salesPlan: dto.salesPlan,
      discountPercent: dto.discountPercent || 0,
      lastActivityAt: new Date(),
      status: hasItems ? MarketerCartStatus.ACTIVE : MarketerCartStatus.ABANDONED,
    };

    if (!hasItems) {
      await this.cartModel.updateMany(filter, {
        $set: { status: MarketerCartStatus.ABANDONED, lastActivityAt: new Date() },
      });
      return null;
    }

    const existing = await this.cartModel.findOne(filter).exec();
    if (existing) {
      Object.assign(existing, payload);
      return existing.save();
    }

    return this.cartModel.create(payload);
  }

  async findAll(query: {
    marketerId?: string;
    customerPhone?: string;
    status?: MarketerCartStatus;
  }) {
    const filter: Record<string, unknown> = {};
    if (query.marketerId) filter.marketer = new Types.ObjectId(query.marketerId);
    if (query.customerPhone) filter.customerPhone = query.customerPhone.trim();
    if (query.status) filter.status = query.status;

    return this.cartModel
      .find(filter)
      .sort({ lastActivityAt: -1 })
      .limit(50)
      .exec();
  }

  async findOne(id: string) {
    const cart = await this.cartModel.findById(id).exec();
    if (!cart) throw new NotFoundException('سبد یافت نشد');
    return cart;
  }

  async markConverted(marketerId: string, customerPhone?: string) {
    const filter: Record<string, unknown> = {
      marketer: new Types.ObjectId(marketerId),
      status: { $in: [MarketerCartStatus.ACTIVE, MarketerCartStatus.ABANDONED] },
    };
    if (customerPhone) filter.customerPhone = customerPhone.trim();
    await this.cartModel.updateMany(filter, {
      $set: { status: MarketerCartStatus.CONVERTED, lastActivityAt: new Date() },
    });
  }

  /** سبدهای رها شده قدیمی‌تر از ۱ ساعت */
  async markStaleAbandoned() {
    const cutoff = new Date(Date.now() - 60 * 60 * 1000);
    await this.cartModel.updateMany(
      { status: MarketerCartStatus.ACTIVE, lastActivityAt: { $lt: cutoff } },
      { $set: { status: MarketerCartStatus.ABANDONED } },
    );
  }
}
