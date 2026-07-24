"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const customer_schema_1 = require("./customer.schema");
let CustomersService = class CustomersService {
    customerModel;
    constructor(customerModel) {
        this.customerModel = customerModel;
    }
    async registerWholesale(body) {
        const phone = (body.phone || '').trim();
        if (!phone)
            throw new common_1.BadRequestException('شماره موبایل الزامی است');
        const name = (body.company || body.name || phone).trim();
        const address = [body.city, body.address].filter(Boolean).join(' — ') || undefined;
        const notes = body.notes;
        const existing = await this.customerModel.findOne({ phone }).exec();
        if (existing) {
            existing.customerType = customer_schema_1.CustomerType.WHOLESALE;
            if (name)
                existing.name = name;
            if (address)
                existing.address = address;
            if (notes)
                existing.notes = notes;
            return existing.save();
        }
        return this.customerModel.create({
            name,
            phone,
            address,
            notes,
            customerType: customer_schema_1.CustomerType.WHOLESALE,
        });
    }
    async ensureWalkInRetail() {
        const phone = '09000000000';
        const existing = await this.customerModel.findOne({ phone }).exec();
        if (existing)
            return existing;
        return this.customerModel.create({
            name: 'مشتری متفرقه (تکی)',
            phone,
            customerType: customer_schema_1.CustomerType.RETAIL,
        });
    }
    async create(createCustomerDto) {
        const customer = new this.customerModel(createCustomerDto);
        return customer.save();
    }
    async findAll(search) {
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
    async findOne(id) {
        const customer = await this.customerModel
            .findById(id)
            .populate('salesPlan')
            .exec();
        if (!customer)
            throw new common_1.NotFoundException('مشتری یافت نشد');
        return customer;
    }
    async findByPhone(phone) {
        return this.customerModel.findOne({ phone }).populate('salesPlan').exec();
    }
    async update(id, updateCustomerDto) {
        const customer = await this.customerModel
            .findByIdAndUpdate(id, updateCustomerDto, { new: true })
            .populate('salesPlan', 'name pricingModel')
            .exec();
        if (!customer)
            throw new common_1.NotFoundException('مشتری یافت نشد');
        return customer;
    }
    async remove(id) {
        const customer = await this.customerModel.findByIdAndDelete(id).exec();
        if (!customer)
            throw new common_1.NotFoundException('مشتری یافت نشد');
        return customer;
    }
};
exports.CustomersService = CustomersService;
exports.CustomersService = CustomersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(customer_schema_1.Customer.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CustomersService);
//# sourceMappingURL=customers.service.js.map