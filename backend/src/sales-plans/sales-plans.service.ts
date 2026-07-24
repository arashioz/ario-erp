import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { SalesPlan, SalesPlanDocument, PricingModel } from './sales-plan.schema';
import { CreateSalesPlanDto, UpdateSalesPlanDto } from './dto/sales-plan.dto';
import { SaleInvoice, SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
import { Product, ProductDocument } from '../products/product.schema';
import { Customer, CustomerDocument } from '../customers/customer.schema';

@Injectable()
export class SalesPlansService {
  constructor(
    @InjectModel(SalesPlan.name) private salesPlanModel: Model<SalesPlanDocument>,
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    @InjectModel(Customer.name) private customerModel: Model<CustomerDocument>,
  ) {}

  private validateDto(dto: CreateSalesPlanDto | UpdateSalesPlanDto) {
    const model = dto.pricingModel as string | undefined;
    if (model === 'package') {
      if (!dto.packageRules?.length) {
        throw new BadRequestException('برای مدل پکیج حداقل یک قانون پکیج لازم است');
      }
      for (const rule of dto.packageRules) {
        if (!rule.items?.length) {
          throw new BadRequestException(`پکیج «${rule.name}» باید حداقل یک محصول داشته باشد`);
        }
        if (rule.discountPercent == null && rule.fixedPackagePrice == null) {
          throw new BadRequestException(
            `پکیج «${rule.name}» باید تخفیف درصدی یا قیمت ثابت داشته باشد`,
          );
        }
      }
    }
    if (model === 'fixed') {
      if (!dto.fixedPrices?.length) {
        throw new BadRequestException('برای مدل قیمت ثابت حداقل یک محصول لازم است');
      }
    }
  }

  async create(dto: CreateSalesPlanDto) {
    this.validateDto(dto);
    const plan = new this.salesPlanModel({
      ...dto,
      discountPercent: dto.discountPercent ?? 0,
      fixedPrices: dto.fixedPrices || [],
      packageRules: dto.packageRules || [],
      customerType: dto.customerType || 'both',
      isActive: dto.isActive ?? true,
    });
    return plan.save();
  }

  async findAll(activeOnly?: boolean) {
    const query: Record<string, unknown> = {};
    if (activeOnly) query.isActive = true;
    return this.salesPlanModel
      .find(query)
      .populate('fixedPrices.product', 'name unit')
      .populate('packageRules.items.product', 'name unit')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string) {
    const plan = await this.salesPlanModel
      .findById(id)
      .populate('fixedPrices.product', 'name unit purchasePrice')
      .populate('packageRules.items.product', 'name unit purchasePrice')
      .exec();
    if (!plan) throw new NotFoundException('پلن فروش یافت نشد');
    return plan;
  }

  async update(id: string, dto: UpdateSalesPlanDto) {
    if (dto.pricingModel || dto.packageRules || dto.fixedPrices) {
      const existing = await this.findOne(id);
      this.validateDto({
        pricingModel: dto.pricingModel || existing.pricingModel,
        packageRules: dto.packageRules ?? existing.packageRules,
        fixedPrices: dto.fixedPrices ?? existing.fixedPrices,
      } as UpdateSalesPlanDto);
    }
    const plan = await this.salesPlanModel
      .findByIdAndUpdate(id, dto, { new: true })
      .populate('fixedPrices.product', 'name unit')
      .populate('packageRules.items.product', 'name unit')
      .exec();
    if (!plan) throw new NotFoundException('پلن فروش یافت نشد');
    return plan;
  }

  async remove(id: string) {
    const plan = await this.salesPlanModel.findByIdAndDelete(id).exec();
    if (!plan) throw new NotFoundException('پلن فروش یافت نشد');
    await this.customerModel.updateMany({ salesPlan: id }, { $unset: { salesPlan: 1 } }).exec();
    return { deleted: true };
  }

  /**
   * پیشنهاد پلن فروش بر اساس الگوی خرید مشتریان
   */
  async suggestPlans(customerId?: string) {
    const match: Record<string, unknown> = {};
    if (customerId && Types.ObjectId.isValid(customerId)) {
      match.customer = new Types.ObjectId(customerId);
    }

    const topProducts = await this.saleInvoiceModel.aggregate([
      ...(Object.keys(match).length ? [{ $match: match }] : []),
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          productName: { $first: '$items.productName' },
          totalQuantity: { $sum: '$items.quantity' },
          totalAmount: { $sum: '$items.totalPrice' },
          orderCount: { $sum: 1 },
          avgQuantity: { $avg: '$items.quantity' },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 12 },
    ]);

    const coPurchase = await this.saleInvoiceModel.aggregate([
      ...(Object.keys(match).length ? [{ $match: match }] : []),
      { $match: { $expr: { $gte: [{ $size: '$items' }, 2] } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$_id',
          products: {
            $push: {
              id: '$items.product',
              name: '$items.productName',
              qty: '$items.quantity',
            },
          },
        },
      },
      { $limit: 200 },
    ]);

    // جفت‌محصول‌های پرتکرار را در حافظه می‌سازیم
    const pairMap = new Map<
      string,
      { a: string; b: string; aName: string; bName: string; count: number; avgAQty: number; avgBQty: number; sumA: number; sumB: number }
    >();
    for (const inv of coPurchase) {
      const products = (inv.products || []).filter((p: { id?: unknown }) => p?.id);
      for (let i = 0; i < products.length; i++) {
        for (let j = i + 1; j < products.length; j++) {
          const a = products[i];
          const b = products[j];
          const aId = String(a.id);
          const bId = String(b.id);
          if (aId === bId) continue;
          const [left, right] = aId < bId ? [a, b] : [b, a];
          const key = `${String(left.id)}::${String(right.id)}`;
          const existing = pairMap.get(key);
          if (existing) {
            existing.count += 1;
            existing.sumA += left.qty || 0;
            existing.sumB += right.qty || 0;
            existing.avgAQty = existing.sumA / existing.count;
            existing.avgBQty = existing.sumB / existing.count;
          } else {
            pairMap.set(key, {
              a: String(left.id),
              b: String(right.id),
              aName: left.name,
              bName: right.name,
              count: 1,
              sumA: left.qty || 0,
              sumB: right.qty || 0,
              avgAQty: left.qty || 0,
              avgBQty: right.qty || 0,
            });
          }
        }
      }
    }
    const topPairs = Array.from(pairMap.values())
      .sort((x, y) => y.count - x.count)
      .slice(0, 5);

    const products = await this.productModel
      .find({ isActive: true })
      .select('name purchasePrice wholesalePercentage retailPercentage wholesalePrice retailPrice unit')
      .limit(20)
      .exec();

    const suggestions: Array<{
      name: string;
      description: string;
      pricingModel: PricingModel;
      wholesalePercentage?: number;
      retailPercentage?: number;
      discountPercent?: number;
      fixedPrices?: Array<{ product: string; wholesalePrice?: number; retailPrice?: number }>;
      packageRules?: Array<{
        name: string;
        items: Array<{ product: string; minQuantity: number }>;
        discountPercent: number;
      }>;
      customerType: 'retail' | 'wholesale' | 'both';
      suggestionReason: string;
      isSuggested: true;
    }> = [];

    // پیشنهاد ۱: پلن درصدی بر اساس میانگین درصد محصولات
    if (products.length) {
      const avgW =
        products.reduce((s, p) => s + (p.wholesalePercentage || 15), 0) / products.length;
      const avgR =
        products.reduce((s, p) => s + (p.retailPercentage || 25), 0) / products.length;
      suggestions.push({
        name: 'پلن درصدی پیشنهادی',
        description: 'بر اساس میانگین حاشیه سود محصولات فعال',
        pricingModel: PricingModel.PERCENTAGE,
        wholesalePercentage: Math.round(avgW),
        retailPercentage: Math.round(avgR),
        discountPercent: customerId ? 3 : 5,
        customerType: 'both',
        suggestionReason: `میانگین ٪ عمده ${Math.round(avgW)} و ٪ خرد ${Math.round(avgR)} از کاتالوگ`,
        isSuggested: true,
      });
    }

    // پیشنهاد ۲: پکیج از محصولات پرتکرار با هم
    if (topPairs.length > 0) {
      const pair = topPairs[0];
      const qtyA = Math.max(5, Math.round(pair.avgAQty / 5) * 5) || 10;
      const qtyB = Math.max(5, Math.round(pair.avgBQty / 5) * 5) || 10;
      suggestions.push({
        name: `پکیج ${pair.aName} + ${pair.bName}`,
        description: `خرید ترکیبی پرتکرار — ${pair.count} فاکتور مشترک`,
        pricingModel: PricingModel.PACKAGE,
        packageRules: [
          {
            name: `${qtyA} ${pair.aName} + ${qtyB} ${pair.bName}`,
            items: [
              { product: pair.a, minQuantity: qtyA },
              { product: pair.b, minQuantity: qtyB },
            ],
            discountPercent: 8,
          },
        ],
        customerType: 'wholesale',
        suggestionReason: `این دو محصول ${pair.count} بار با هم خریداری شده‌اند`,
        isSuggested: true,
      });
    } else if (topProducts.length >= 2) {
      const a = topProducts[0];
      const b = topProducts[1];
      const qtyA = Math.max(10, Math.round((a.avgQuantity || 10) / 5) * 5);
      const qtyB = Math.max(5, Math.round((b.avgQuantity || 5) / 5) * 5);
      suggestions.push({
        name: `پکیج ${a.productName} + ${b.productName}`,
        description: 'پکیج از دو محصول پرفروش',
        pricingModel: PricingModel.PACKAGE,
        packageRules: [
          {
            name: `${qtyA} ${a.productName} + ${qtyB} ${b.productName}`,
            items: [
              { product: String(a._id), minQuantity: qtyA },
              { product: String(b._id), minQuantity: qtyB },
            ],
            discountPercent: 10,
          },
        ],
        customerType: 'wholesale',
        suggestionReason: 'بر اساس محصولات پرفروش — نمونه: ۲۰ نایلون + ۱۰ کارتن',
        isSuggested: true,
      });
    }

    // پیشنهاد ۳: قیمت ثابت برای محصولات پرفروش با کمی تخفیف
    if (topProducts.length > 0) {
      const topIds = topProducts.slice(0, 5).map((t) => t._id).filter(Boolean);
      const topDocs = await this.productModel
        .find({ _id: { $in: topIds } })
        .select('name wholesalePrice retailPrice purchasePrice wholesalePercentage retailPercentage')
        .exec();

      if (topDocs.length) {
        suggestions.push({
          name: 'پلن قیمت ثابت پرفروش‌ها',
          description: 'قیمت ثابت با ۵٪ تخفیف نسبت به قیمت فعلی عمده',
          pricingModel: PricingModel.FIXED,
          fixedPrices: topDocs.map((p) => {
            const baseW =
              p.wholesalePrice ||
              Math.round(p.purchasePrice * (1 + (p.wholesalePercentage || 0) / 100));
            const baseR =
              p.retailPrice ||
              Math.round(p.purchasePrice * (1 + (p.retailPercentage || 0) / 100));
            return {
              product: String(p._id),
              wholesalePrice: Math.round(baseW * 0.95),
              retailPrice: Math.round(baseR * 0.97),
            };
          }),
          customerType: 'both',
          suggestionReason: 'قیمت‌گذاری ثابت روی محصولات پرفروش با حاشیه رقابتی',
          isSuggested: true,
        });
      }
    }

    return {
      basedOn: customerId ? 'customer' : 'all',
      customerId: customerId || null,
      topProducts,
      coPurchase: topPairs,
      suggestions,
    };
  }

  async acceptSuggestion(dto: CreateSalesPlanDto) {
    return this.create({ ...dto, isSuggested: true });
  }
}
