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
exports.MarketersService = void 0;
exports.normalizePhone = normalizePhone;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const marketer_schema_1 = require("./marketer.schema");
function normalizePhone(raw) {
    const map = {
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
let MarketersService = class MarketersService {
    marketerModel;
    constructor(marketerModel) {
        this.marketerModel = marketerModel;
    }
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
    async create(createMarketerDto) {
        const phone = normalizePhone(createMarketerDto.phone);
        const existing = await this.marketerModel.findOne({ phone }).exec();
        if (existing) {
            throw new common_1.BadRequestException('این شماره تماس قبلاً ثبت شده');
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
    async findOne(id) {
        const marketer = await this.marketerModel.findById(id).exec();
        if (!marketer)
            throw new common_1.NotFoundException('بازاریاب یافت نشد');
        return marketer;
    }
    async findByPhone(phone) {
        return this.marketerModel.findOne({ phone: normalizePhone(phone) }).exec();
    }
    async login(loginDto) {
        const phone = normalizePhone(loginDto.phone);
        if (!phone || !loginDto.password) {
            throw new common_1.BadRequestException('شماره و رمز عبور الزامی است');
        }
        let marketer = await this.marketerModel.findOne({ phone }).exec();
        if (!marketer) {
            const all = await this.marketerModel.find().exec();
            marketer =
                all.find((m) => normalizePhone(m.phone) === phone) || null;
        }
        if (!marketer) {
            throw new common_1.NotFoundException('بازاریاب با این شماره ثبت نشده است');
        }
        if (marketer.password !== loginDto.password) {
            throw new common_1.BadRequestException('رمز عبور اشتباه است');
        }
        if (!marketer.isActive) {
            throw new common_1.BadRequestException('حساب کاربری غیرفعال است');
        }
        const { password, ...result } = marketer.toObject();
        return result;
    }
    async update(id, updateDto) {
        const patch = { ...updateDto };
        if (patch.phone)
            patch.phone = normalizePhone(patch.phone);
        const marketer = await this.marketerModel.findByIdAndUpdate(id, patch, { new: true }).exec();
        if (!marketer)
            throw new common_1.NotFoundException('بازاریاب یافت نشد');
        return marketer;
    }
    async remove(id) {
        const marketer = await this.marketerModel.findByIdAndDelete(id).exec();
        if (!marketer)
            throw new common_1.NotFoundException('بازاریاب یافت نشد');
        return marketer;
    }
};
exports.MarketersService = MarketersService;
exports.MarketersService = MarketersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(marketer_schema_1.Marketer.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], MarketersService);
//# sourceMappingURL=marketers.service.js.map