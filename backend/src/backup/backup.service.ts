import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

const SKIP = new Set(['system.indexes', 'system.profile', 'system.users', 'system.version']);

@Injectable()
export class BackupService {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  private assertPassword(password?: string) {
    const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
    if (!password || password !== expected) {
      throw new ForbiddenException('رمز بک‌آپ نادرست است');
    }
  }

  async exportAll() {
    const db = this.connection.db;
    if (!db) throw new BadRequestException('اتصال دیتابیس برقرار نیست');

    const cols = await db.listCollections().toArray();
    const collections: Record<string, unknown[]> = {};
    let totalDocs = 0;

    for (const col of cols) {
      const name = col.name;
      if (SKIP.has(name) || name.startsWith('system.')) continue;
      const docs = await db.collection(name).find({}).toArray();
      collections[name] = docs.map((d) => {
        const copy = { ...d } as Record<string, unknown>;
        if (copy._id) copy._id = String(copy._id);
        return copy;
      });
      totalDocs += docs.length;
    }

    return {
      version: 1,
      app: 'ario-wholesale',
      exportedAt: new Date().toISOString(),
      totalDocs,
      collections,
    };
  }

  async importAll(body: {
    password?: string;
    mode?: 'replace' | 'merge';
    version?: number;
    collections?: Record<string, unknown[]>;
  }) {
    this.assertPassword(body.password);
    const collections = body.collections;
    if (!collections || typeof collections !== 'object') {
      throw new BadRequestException('فایل بک‌آپ نامعتبر است (collections)');
    }

    const db = this.connection.db;
    if (!db) throw new BadRequestException('اتصال دیتابیس برقرار نیست');

    const mode = body.mode === 'merge' ? 'merge' : 'replace';
    const { ObjectId } = await import('mongodb');
    const summary: Record<string, number> = {};

    for (const [name, docs] of Object.entries(collections)) {
      if (!Array.isArray(docs)) continue;
      if (SKIP.has(name) || name.startsWith('system.')) continue;

      const col = db.collection(name);
      if (mode === 'replace') {
        await col.deleteMany({});
      }

      if (docs.length === 0) {
        summary[name] = 0;
        continue;
      }

      const prepared = docs.map((raw) => {
        const doc = { ...(raw as Record<string, unknown>) };
        if (doc._id && typeof doc._id === 'string' && ObjectId.isValid(doc._id)) {
          doc._id = new ObjectId(doc._id);
        }
        // تبدیل رشته‌های ObjectId رایج در فیلدهای ارجاع (بهترین تلاش)
        for (const [k, v] of Object.entries(doc)) {
          if (
            typeof v === 'string' &&
            ObjectId.isValid(v) &&
            (k === 'category' ||
              k === 'customer' ||
              k === 'product' ||
              k === 'marketer' ||
              k === 'warehouse' ||
              k === 'account' ||
              k === 'cashbox' ||
              k === 'bankAccount' ||
              k === 'parent' ||
              k === 'salesPlan')
          ) {
            doc[k] = new ObjectId(v);
          }
        }
        return doc;
      });

      if (mode === 'merge') {
        let n = 0;
        for (const doc of prepared) {
          const id = (doc as { _id?: unknown })._id;
          if (id) {
            await col.replaceOne({ _id: id }, doc as any, { upsert: true });
          } else {
            await col.insertOne(doc as any);
          }
          n += 1;
        }
        summary[name] = n;
      } else {
        const result = await col.insertMany(prepared as any[], { ordered: false });
        summary[name] = result.insertedCount;
      }
    }

    return {
      success: true,
      mode,
      importedAt: new Date().toISOString(),
      summary,
      total: Object.values(summary).reduce((a, b) => a + b, 0),
    };
  }
}
