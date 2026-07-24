import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Warehouse, WarehouseDocument } from './warehouse.schema';
import { CreateWarehouseDto, UpdateWarehouseDto } from './dto/create-warehouse.dto';

@Injectable()
export class WarehousesService {
  constructor(@InjectModel(Warehouse.name) private warehouseModel: Model<WarehouseDocument>) {}

  async create(createWarehouseDto: CreateWarehouseDto) {
    const warehouse = new this.warehouseModel(createWarehouseDto);
    return warehouse.save();
  }

  async findAll(search?: string) {
    const query = search ? { name: { $regex: search, $options: 'i' } } : {};
    return this.warehouseModel.find(query).sort({ name: 1 }).exec();
  }

  async findOne(id: string) {
    const warehouse = await this.warehouseModel.findById(id).exec();
    if (!warehouse) throw new NotFoundException('انبار یافت نشد');
    return warehouse;
  }

  async update(id: string, updateWarehouseDto: UpdateWarehouseDto) {
    const warehouse = await this.warehouseModel.findByIdAndUpdate(id, updateWarehouseDto, { new: true }).exec();
    if (!warehouse) throw new NotFoundException('انبار یافت نشد');
    return warehouse;
  }

  async remove(id: string) {
    const warehouse = await this.warehouseModel.findByIdAndDelete(id).exec();
    if (!warehouse) throw new NotFoundException('انبار یافت نشد');
    return warehouse;
  }
}
