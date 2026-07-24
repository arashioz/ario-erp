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
exports.BackupService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const SKIP = new Set(['system.indexes', 'system.profile', 'system.users', 'system.version']);
let BackupService = class BackupService {
    connection;
    constructor(connection) {
        this.connection = connection;
    }
    assertPassword(password) {
        const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
        if (!password || password !== expected) {
            throw new common_1.ForbiddenException('رمز بک‌آپ نادرست است');
        }
    }
    async exportAll() {
        const db = this.connection.db;
        if (!db)
            throw new common_1.BadRequestException('اتصال دیتابیس برقرار نیست');
        const cols = await db.listCollections().toArray();
        const collections = {};
        let totalDocs = 0;
        for (const col of cols) {
            const name = col.name;
            if (SKIP.has(name) || name.startsWith('system.'))
                continue;
            const docs = await db.collection(name).find({}).toArray();
            collections[name] = docs.map((d) => {
                const copy = { ...d };
                if (copy._id)
                    copy._id = String(copy._id);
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
    async importAll(body) {
        this.assertPassword(body.password);
        const collections = body.collections;
        if (!collections || typeof collections !== 'object') {
            throw new common_1.BadRequestException('فایل بک‌آپ نامعتبر است (collections)');
        }
        const db = this.connection.db;
        if (!db)
            throw new common_1.BadRequestException('اتصال دیتابیس برقرار نیست');
        const mode = body.mode === 'merge' ? 'merge' : 'replace';
        const { ObjectId } = await import('mongodb');
        const summary = {};
        for (const [name, docs] of Object.entries(collections)) {
            if (!Array.isArray(docs))
                continue;
            if (SKIP.has(name) || name.startsWith('system.'))
                continue;
            const col = db.collection(name);
            if (mode === 'replace') {
                await col.deleteMany({});
            }
            if (docs.length === 0) {
                summary[name] = 0;
                continue;
            }
            const prepared = docs.map((raw) => {
                const doc = { ...raw };
                if (doc._id && typeof doc._id === 'string' && ObjectId.isValid(doc._id)) {
                    doc._id = new ObjectId(doc._id);
                }
                for (const [k, v] of Object.entries(doc)) {
                    if (typeof v === 'string' &&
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
                            k === 'salesPlan')) {
                        doc[k] = new ObjectId(v);
                    }
                }
                return doc;
            });
            if (mode === 'merge') {
                let n = 0;
                for (const doc of prepared) {
                    const id = doc._id;
                    if (id) {
                        await col.replaceOne({ _id: id }, doc, { upsert: true });
                    }
                    else {
                        await col.insertOne(doc);
                    }
                    n += 1;
                }
                summary[name] = n;
            }
            else {
                const result = await col.insertMany(prepared, { ordered: false });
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
};
exports.BackupService = BackupService;
exports.BackupService = BackupService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectConnection)()),
    __metadata("design:paramtypes", [mongoose_2.Connection])
], BackupService);
//# sourceMappingURL=backup.service.js.map