import { Injectable, NotFoundException, BadRequestException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Marketer, MarketerDocument } from './marketer.schema';
import { CreateMarketerDto, LoginMarketerDto } from './dto/create-marketer.dto';

/** نرمال‌سازی شماره: ارقام فارسی/عربی → انگلیسی + حذف فاصله و خط تیره */
export function normalizePhone(raw: string): string {
  const map: Record<string, string> = {
    '۰': '0',
    '۱': '1',
    '۲': '2',
    '۳': '3',
    '۴': '4',
    '۵': '5',
    '۶': '6',
    '۷': '7',
    '۸': '8',
    '۹': '9',
    '٠': '0',
    '١': '1',
    '٢': '2',
    '٣': '3',
    '٤': '4',
    '٥': '5',
    '٦': '6',
    '٧': '7',
    '٨': '8',
    '٩': '9',
  };
  return String(raw || '')
    .trim()
    .replace(/[۰-۹٠-٩]/g, (d) => map[d] || d)
    .replace(/[\s\-()]/g, '');
}

@Injectable()
export class MarketersService implements OnModuleInit {
  constructor(@InjectModel(Marketer.name) private marketerModel: Model<MarketerDocument>) {}

  async onModuleInit() {
    const count = await this.marketerModel.countDocuments();
    if (count === 0) {
      await this.marketerModel.create({
        name: 'بازاریاب نمونه',
        phone: '09121112233',
        password: 'marketer123',
        isActive: true,
        monthlyRevenueTarget: 0,
      });
    }
  }

  async create(createMarketerDto: CreateMarketerDto) {
    const phone = normalizePhone(createMarketerDto.phone);
    const existing = await this.marketerModel.findOne({ phone }).exec();
    if (existing) {
      throw new BadRequestException('این شماره تماس قبلاً ثبت شده');
    }
    const marketer = new this.marketerModel({
      ...createMarketerDto,
      phone,
    });
    return marketer.save();
  }

  async findAll() {
    return this.marketerModel.find().sort({ name: 1 }).exec();
  }

  async findOne(id: string) {
    const marketer = await this.marketerModel.findById(id).exec();
    if (!marketer) throw new NotFoundException('بازاریاب یافت نشد');
    return marketer;
  }

  async findByPhone(phone: string) {
    return this.marketerModel.findOne({ phone: normalizePhone(phone) }).exec();
  }

  async login(loginDto: LoginMarketerDto) {
    const phone = normalizePhone(loginDto.phone);
    if (!phone || !loginDto.password) {
      throw new BadRequestException('شماره و رمز عبور الزامی است');
    }

    let marketer = await this.marketerModel.findOne({ phone }).exec();

    // سازگاری با شماره‌های ذخیره‌شده با فاصله/فرمت متفاوت
    if (!marketer) {
      const all = await this.marketerModel.find().exec();
      marketer =
        all.find((m) => normalizePhone(m.phone) === phone) || null;
    }

    if (!marketer) {
      throw new NotFoundException('بازاریاب با این شماره ثبت نشده است');
    }
    if (marketer.password !== loginDto.password) {
      throw new BadRequestException('رمز عبور اشتباه است');
    }
    if (!marketer.isActive) {
      throw new BadRequestException('حساب کاربری غیرفعال است');
    }
    const { password, ...result } = marketer.toObject();
    return result;
  }

  async update(id: string, updateDto: Partial<CreateMarketerDto>) {
    const patch = { ...updateDto };
    if (patch.phone) patch.phone = normalizePhone(patch.phone);
    const marketer = await this.marketerModel.findByIdAndUpdate(id, patch, { new: true }).exec();
    if (!marketer) throw new NotFoundException('بازاریاب یافت نشد');
    return marketer;
  }

  async remove(id: string) {
    const marketer = await this.marketerModel.findByIdAndDelete(id).exec();
    if (!marketer) throw new NotFoundException('بازاریاب یافت نشد');
    return marketer;
  }
}
