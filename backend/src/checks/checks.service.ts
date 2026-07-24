import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Check, CheckDocument, CheckStatus } from './check.schema';
import { CreateCheckDto, UpdateCheckDto } from './dto/create-check.dto';

@Injectable()
export class ChecksService {
  constructor(@InjectModel(Check.name) private checkModel: Model<CheckDocument>) {}

  async create(dto: CreateCheckDto) {
    const check = new this.checkModel({
      ...dto,
      dueDate: new Date(dto.dueDate),
      status: CheckStatus.PENDING,
    });
    return check.save();
  }

  async findAll(status?: string) {
    const query: any = {};
    if (status) query.status = status;
    return this.checkModel
      .find(query)
      .populate('customer', 'name phone')
      .sort({ dueDate: 1 })
      .exec();
  }

  /** چک‌های سررسید نزدیک (پیش‌فرض ۷ روز) */
  async getReminders(days = 7) {
    const now = new Date();
    const until = new Date();
    until.setDate(until.getDate() + days);

    const upcoming = await this.checkModel
      .find({
        status: CheckStatus.PENDING,
        dueDate: { $gte: now, $lte: until },
      })
      .populate('customer', 'name phone')
      .sort({ dueDate: 1 })
      .exec();

    const overdue = await this.checkModel
      .find({
        status: CheckStatus.PENDING,
        dueDate: { $lt: now },
      })
      .populate('customer', 'name phone')
      .sort({ dueDate: 1 })
      .exec();

    return { upcoming, overdue, days };
  }

  async findOne(id: string) {
    const check = await this.checkModel.findById(id).populate('customer', 'name phone').exec();
    if (!check) throw new NotFoundException('چک یافت نشد');
    return check;
  }

  async update(id: string, dto: UpdateCheckDto) {
    const payload: any = { ...dto };
    if (dto.dueDate) payload.dueDate = new Date(dto.dueDate);
    if (dto.status === 'paid' && !dto.paidAt) payload.paidAt = new Date();
    if (dto.paidAt) payload.paidAt = new Date(dto.paidAt);

    const check = await this.checkModel.findByIdAndUpdate(id, payload, { new: true }).exec();
    if (!check) throw new NotFoundException('چک یافت نشد');
    return check;
  }

  async remove(id: string) {
    const check = await this.checkModel.findByIdAndDelete(id).exec();
    if (!check) throw new NotFoundException('چک یافت نشد');
    return check;
  }
}
