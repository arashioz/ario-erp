/**
 * Seed دیتای خام برای توسعه / Docker
 * Usage: MONGODB_URI=mongodb://localhost:27017/ario_db npx ts-node scripts/seed.ts
 *    or: npm run seed
 */
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ario_db';

async function seed() {
  console.log('Connecting:', MONGODB_URI);
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db!;

  const dropIf = async (name: string) => {
    const cols = await db.listCollections({ name }).toArray();
    if (cols.length) await db.collection(name).drop().catch(() => undefined);
  };

  // پاک‌سازی سبک برای دیتای دمو (فقط اگر SEED_RESET=1)
  if (process.env.SEED_RESET === '1') {
    for (const c of [
      'categories',
      'products',
      'customers',
      'marketers',
      'saleinvoices',
      'orders',
      'purchaseinvoices',
      'checks',
      'salesplans',
      'festivals',
    ]) {
      await dropIf(c);
    }
    console.log('Collections reset.');
  }

  const categories = db.collection('categories');
  const products = db.collection('products');
  const customers = db.collection('customers');
  const marketers = db.collection('marketers');
  const saleInvoices = db.collection('saleinvoices');
  const orders = db.collection('orders');

  const existingProducts = await products.countDocuments();
  if (existingProducts > 0 && process.env.SEED_RESET !== '1') {
    console.log(`DB already has ${existingProducts} products — skip seed (set SEED_RESET=1 to recreate).`);
    await mongoose.disconnect();
    return;
  }

  const now = new Date();
  const catId = new mongoose.Types.ObjectId();
  await categories.insertOne({
    _id: catId,
    name: 'قند و شکر',
    description: 'محصولات پایه عمده',
    createdAt: now,
    updatedAt: now,
  });

  const p1 = new mongoose.Types.ObjectId();
  const p2 = new mongoose.Types.ObjectId();
  const p3 = new mongoose.Types.ObjectId();
  await products.insertMany([
    {
      _id: p1,
      name: 'شکر سفید ۵۰ کیلویی',
      barcode: 'ARIO-S50',
      category: catId,
      purchasePrice: 1800000,
      wholesalePrice: 2100000,
      retailPrice: 2300000,
      wholesalePercentage: 0,
      retailPercentage: 0,
      stock: 200,
      minStock: 20,
      unit: 'کیسه',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: p2,
      name: 'قند حبه ۱۰ کیلویی',
      barcode: 'ARIO-Q10',
      category: catId,
      purchasePrice: 420000,
      wholesalePrice: 510000,
      retailPrice: 560000,
      stock: 150,
      minStock: 15,
      unit: 'کارتن',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: p3,
      name: 'نایلون بسته‌بندی',
      barcode: 'ARIO-NYL',
      category: catId,
      purchasePrice: 85000,
      wholesalePrice: 110000,
      retailPrice: 130000,
      stock: 500,
      minStock: 50,
      unit: 'عدد',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
  ]);

  const c1 = new mongoose.Types.ObjectId();
  const c2 = new mongoose.Types.ObjectId();
  await customers.insertMany([
    {
      _id: c1,
      name: 'سوپرمارکت آریا',
      phone: '09121234567',
      address: 'تهران، خیابان ولیعصر، پلاک ۱۲۰',
      customerType: 'wholesale',
      discountPercent: 2,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: c2,
      name: 'قنادی شیرین',
      phone: '09129876543',
      address: 'اصفهان، خیابان چهارباغ',
      customerType: 'retail',
      discountPercent: 0,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
  ]);

  const m1 = new mongoose.Types.ObjectId();
  await marketers.insertOne({
    _id: m1,
    name: 'رضا بازاریاب',
    phone: '09121112233',
    password: 'marketer123',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  });

  // فاکتور فروش با سود
  const invItems = [
    {
      product: p1,
      productName: 'شکر سفید ۵۰ کیلویی',
      quantity: 10,
      unitPrice: 2100000,
      totalPrice: 21000000,
      unitCost: 1800000,
      totalCost: 18000000,
    },
    {
      product: p2,
      productName: 'قند حبه ۱۰ کیلویی',
      quantity: 5,
      unitPrice: 510000,
      totalPrice: 2550000,
      unitCost: 420000,
      totalCost: 2100000,
    },
  ];
  const totalAmount = 23550000;
  const totalCost = 20100000;
  const profit = totalAmount - totalCost;

  const invId = new mongoose.Types.ObjectId();
  await saleInvoices.insertOne({
    _id: invId,
    invoiceNumber: `SAL-SEED-${Date.now()}`,
    date: now,
    customer: c1,
    saleType: 'wholesale',
    items: invItems,
    totalAmount,
    totalQuantity: 15,
    totalCost,
    profit,
    profitPercent: Math.round((profit / totalAmount) * 1000) / 10,
    paymentMethod: 'credit',
    paymentStatus: 'unpaid',
    paymentDueDate: new Date(now.getTime() + 14 * 86400000),
    marketer: m1,
    notes: 'فاکتور نمونه نسیه ۲ هفته‌ای',
    createdAt: now,
    updatedAt: now,
  });

  // سفارش سایت (هنوز فاکتور نشده)
  await orders.insertOne({
    orderNumber: `WEB-SEED-${Date.now()}`,
    customerPhone: '09129876543',
    customerName: 'قنادی شیرین',
    customer: c2,
    type: 'retail',
    status: 'pending',
    items: [
      {
        product: p3,
        productName: 'نایلون بسته‌بندی',
        quantity: 20,
        unitPrice: 130000,
        totalPrice: 2600000,
      },
    ],
    totalAmount: 2600000,
    totalQuantity: 20,
    city: 'اصفهان',
    address: 'چهارباغ، پلاک ۴۵',
    source: 'storefront',
    paymentStatus: 'unpaid',
    isConvertedToInvoice: false,
    createdAt: now,
    updatedAt: now,
  });

  // کسر موجودی نمونه فاکتور
  await products.updateOne({ _id: p1 }, { $inc: { stock: -10 } });
  await products.updateOne({ _id: p2 }, { $inc: { stock: -5 } });

  console.log('Seed OK');
  console.log('  Admin: admin / admin123');
  console.log('  Marketer: 09121112233 / marketer123');
  console.log('  Customer phones: 09121234567 , 09129876543');
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
