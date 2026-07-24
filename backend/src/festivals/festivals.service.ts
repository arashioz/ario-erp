import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Festival, FestivalDocument } from './festival.schema';
import { CreateFestivalDto, UpdateFestivalDto } from './dto/festival.dto';

@Injectable()
export class FestivalsService {
  constructor(@InjectModel(Festival.name) private festivalModel: Model<FestivalDocument>) {}

  private validate(dto: CreateFestivalDto | UpdateFestivalDto) {
    if (dto.startDate && dto.endDate && new Date(dto.startDate) > new Date(dto.endDate)) {
      throw new BadRequestException('تاریخ شروع نمی‌تواند بعد از پایان باشد');
    }
    const model = dto.pricingModel as string | undefined;
    if (model === 'package') {
      if (!dto.packageRules?.length) {
        throw new BadRequestException('برای جشنواره پکیجی حداقل یک قانون لازم است');
      }
    }
    if (model === 'fixed') {
      if (!dto.fixedPrices?.length) {
        throw new BadRequestException('برای جشنواره قیمت ثابت حداقل یک محصول لازم است');
      }
    }
  }

  async create(dto: CreateFestivalDto) {
    this.validate(dto);
    const festival = new this.festivalModel({
      ...dto,
      startDate: new Date(dto.startDate),
      endDate: new Date(dto.endDate),
      discountPercent: dto.discountPercent ?? 0,
      fixedPrices: dto.fixedPrices || [],
      packageRules: dto.packageRules || [],
      customerType: dto.customerType || 'both',
      priority: dto.priority ?? 0,
      isActive: dto.isActive ?? true,
    });
    return festival.save();
  }

  async findAll(opts?: { activeOnly?: boolean; currentOnly?: boolean }) {
    const query: Record<string, unknown> = {};
    if (opts?.activeOnly) query.isActive = true;
    if (opts?.currentOnly) {
      const now = new Date();
      query.isActive = true;
      query.startDate = { $lte: now };
      query.endDate = { $gte: now };
    }
    return this.festivalModel
      .find(query)
      .populate('fixedPrices.product', 'name unit')
      .populate('packageRules.items.product', 'name unit')
      .populate('linkedSalesPlan', 'name pricingModel')
      .sort({ priority: -1, startDate: -1 })
      .exec();
  }

  async findOne(id: string) {
    const festival = await this.festivalModel
      .findById(id)
      .populate('fixedPrices.product', 'name unit purchasePrice')
      .populate('packageRules.items.product', 'name unit purchasePrice')
      .populate('linkedSalesPlan', 'name pricingModel')
      .exec();
    if (!festival) throw new NotFoundException('جشنواره یافت نشد');
    return festival;
  }

  async update(id: string, dto: UpdateFestivalDto) {
    this.validate(dto);
    const payload: Record<string, unknown> = { ...dto };
    if (dto.startDate) payload.startDate = new Date(dto.startDate);
    if (dto.endDate) payload.endDate = new Date(dto.endDate);
    const festival = await this.festivalModel
      .findByIdAndUpdate(id, payload, { new: true })
      .populate('fixedPrices.product', 'name unit')
      .populate('packageRules.items.product', 'name unit')
      .exec();
    if (!festival) throw new NotFoundException('جشنواره یافت نشد');
    return festival;
  }

  async remove(id: string) {
    const festival = await this.festivalModel.findByIdAndDelete(id).exec();
    if (!festival) throw new NotFoundException('جشنواره یافت نشد');
    return { deleted: true };
  }

  /** جشنواره‌های فعال در تاریخ مشخص */
  async getActiveAt(date = new Date(), customerType?: 'retail' | 'wholesale') {
    const query: Record<string, unknown> = {
      isActive: true,
      startDate: { $lte: date },
      endDate: { $gte: date },
    };
    if (customerType) {
      query.customerType = { $in: [customerType, 'both'] };
    }
    return this.festivalModel
      .find(query)
      .populate('fixedPrices.product', 'name unit')
      .populate('packageRules.items.product', 'name unit')
      .sort({ priority: -1 })
      .exec();
  }
}
