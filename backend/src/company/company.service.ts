import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CompanyProfile, CompanyProfileDocument } from './company.schema';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompanyService implements OnModuleInit {
  constructor(
    @InjectModel(CompanyProfile.name)
    private readonly companyModel: Model<CompanyProfileDocument>,
  ) {}

  async onModuleInit() {
    const count = await this.companyModel.countDocuments();
    if (count === 0) {
      await this.companyModel.create({
        name: 'آریو قند',
        defaultCurrency: 'IRR',
        defaultVatPercent: 10,
      });
    }
  }

  async get() {
    let doc = await this.companyModel.findOne().lean();
    if (!doc) {
      doc = (await this.companyModel.create({ name: 'آریو قند' })).toObject();
    }
    return doc;
  }

  async update(dto: UpdateCompanyDto) {
    const existing = await this.companyModel.findOne();
    if (!existing) {
      return this.companyModel.create(dto);
    }
    Object.assign(existing, dto);
    await existing.save();
    return existing;
  }
}
