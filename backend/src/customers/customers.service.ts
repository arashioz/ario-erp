import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Customer, CustomerDocument, CustomerType } from './customer.schema';
import { CreateCustomerDto, UpdateCustomerDto } from './dto/create-customer.dto';

@Injectable()
export class CustomersService {
  constructor(@InjectModel(Customer.name) private customerModel: Model<CustomerDocument>) {}

  async registerWholesale(body: {
    phone: string;
    name?: string;
    company?: string;
    city?: string;
    address?: string;
    notes?: string;
  }) {
    const phone = (body.phone || '').trim();
    if (!phone) throw new BadRequestException('شماره موبایل الزامی است');
    const name = (body.company || body.name || phone).trim();
    const address = [body.city, body.address].filter(Boolean).join(' — ') || undefined;
    const notes = body.notes;

    const existing = await this.customerModel.findOne({ phone }).exec();
    if (existing) {
      existing.customerType = CustomerType.WHOLESALE;
      if (name) existing.name = name;
      if (address) existing.address = address;
      if (notes) existing.notes = notes;
      return existing.save();
    }

    return this.customerModel.create({
      name,
      phone,
      address,
      notes,
      customerType: CustomerType.WHOLESALE,
    });
  }

  async ensureWalkInRetail() {
    const phone = '09000000000';
    const existing = await this.customerModel.findOne({ phone }).exec();
    if (existing) return existing;
    return this.customerModel.create({
      name: 'مشتری متفرقه (تکی)',
      phone,
      customerType: CustomerType.RETAIL,
    });
  }

  async create(createCustomerDto: CreateCustomerDto) {
    const customer = new this.customerModel(createCustomerDto);
    return customer.save();
  }

  async findAll(search?: string) {
    const query = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
          ],
        }
      : {};
    return this.customerModel
      .find(query)
      .populate('salesPlan', 'name pricingModel discountPercent')
      .sort({ name: 1 })
      .exec();
  }

  async findOne(id: string) {
    const customer = await this.customerModel
      .findById(id)
      .populate('salesPlan')
      .exec();
    if (!customer) throw new NotFoundException('مشتری یافت نشد');
    return customer;
  }

  async findByPhone(phone: string) {
    return this.customerModel.findOne({ phone }).populate('salesPlan').exec();
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.customerModel
      .findByIdAndUpdate(id, updateCustomerDto, { new: true })
      .populate('salesPlan', 'name pricingModel')
      .exec();
    if (!customer) throw new NotFoundException('مشتری یافت نشد');
    return customer;
  }

  async remove(id: string) {
    const customer = await this.customerModel.findByIdAndDelete(id).exec();
    if (!customer) throw new NotFoundException('مشتری یافت نشد');
    return customer;
  }
}
