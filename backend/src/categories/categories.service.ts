import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(@InjectModel(Category.name) private categoryModel: Model<CategoryDocument>) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const name = String(createCategoryDto.name || '').trim();
    if (!name) throw new BadRequestException('نام دسته‌بندی الزامی است');
    const exists = await this.categoryModel.findOne({ name }).exec();
    if (exists) throw new BadRequestException('این دسته‌بندی از قبل وجود دارد');
    const category = new this.categoryModel({ ...createCategoryDto, name });
    return category.save();
  }

  async findAll(search?: string) {
    const query = search ? { name: { $regex: search, $options: 'i' } } : {};
    return this.categoryModel.find(query).sort({ name: 1 }).exec();
  }

  async findOne(id: string) {
    const category = await this.categoryModel.findById(id).exec();
    if (!category) throw new NotFoundException('دسته‌بندی یافت نشد');
    return category;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.categoryModel.findByIdAndUpdate(id, updateCategoryDto, { new: true }).exec();
    if (!category) throw new NotFoundException('دسته‌بندی یافت نشد');
    return category;
  }

  async remove(id: string) {
    const category = await this.categoryModel.findByIdAndDelete(id).exec();
    if (!category) throw new NotFoundException('دسته‌بندی یافت نشد');
    return category;
  }
}
