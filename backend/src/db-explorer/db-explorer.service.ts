import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { AppSettingsService } from '../app-settings/app-settings.service';

const BLOCKED = new Set([
  'system.indexes',
  'system.profile',
  'system.users',
  'system.version',
  'admin_users',
  'moodian_credentials',
  'moodian_logs',
  'moodian_submissions',
]);

const MAX_LIMIT = 100;

@Injectable()
export class DbExplorerService {
  constructor(
    @InjectConnection() private readonly connection: Connection,
    private readonly appSettingsService: AppSettingsService,
  ) {}

  async listCollections() {
    const db = this.connection.db;
    if (!db) return [];
    const cols = await db.listCollections().toArray();
    return cols
      .map((c) => c.name)
      .filter((name) => !BLOCKED.has(name) && !name.startsWith('system.'))
      .sort();
  }

  async query(input: {
    password?: string;
    collection: string;
    filter?: Record<string, unknown>;
    projection?: Record<string, unknown>;
    sort?: Record<string, 1 | -1>;
    limit?: number;
    skip?: number;
  }) {
    await this.appSettingsService.assertPassword('delete', input.password);

    const name = String(input.collection || '').trim();
    if (!name || BLOCKED.has(name) || name.startsWith('system.')) {
      throw new BadRequestException('این کالکشن مجاز نیست');
    }

    const allowed = await this.listCollections();
    if (!allowed.includes(name)) {
      throw new BadRequestException('این کالکشن مجاز نیست');
    }

    let filter: Record<string, unknown> = {};
    if (input.filter && typeof input.filter === 'object' && !Array.isArray(input.filter)) {
      filter = input.filter;
      const raw = JSON.stringify(filter);
      if (/\$where|\$function|mapReduce/i.test(raw)) {
        throw new BadRequestException('عملگر غیرمجاز در فیلتر');
      }
    }

    const limit = Math.min(Math.max(Number(input.limit) || 20, 1), MAX_LIMIT);
    const skip = Math.max(Number(input.skip) || 0, 0);
    const sort = input.sort && typeof input.sort === 'object' ? input.sort : { _id: -1 as const };
    const projection =
      input.projection && typeof input.projection === 'object' ? input.projection : undefined;

    const db = this.connection.db;
    if (!db) throw new BadRequestException('اتصال دیتابیس برقرار نیست');

    const col = db.collection(name);
    const [docs, total] = await Promise.all([
      col
        .find(filter, projection ? { projection } : undefined)
        .sort(sort as Record<string, 1 | -1>)
        .skip(skip)
        .limit(limit)
        .toArray(),
      col.countDocuments(filter),
    ]);

    const sanitized = docs.map((doc) => {
      const copy = { ...doc } as Record<string, unknown>;
      if (copy._id) copy._id = String(copy._id);
      for (const key of Object.keys(copy)) {
        if (/password|secret|token|credential/i.test(key)) {
          copy[key] = '••••••••';
        }
      }
      return copy;
    });

    return {
      collection: name,
      total,
      count: sanitized.length,
      limit,
      skip,
      docs: sanitized,
    };
  }
}
