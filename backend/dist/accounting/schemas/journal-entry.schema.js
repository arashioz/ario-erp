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
Object.defineProperty(exports, "__esModule", { value: true });
exports.JournalEntrySchema = exports.JournalEntry = exports.JournalLine = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const expense_schema_1 = require("./expense.schema");
let JournalLine = class JournalLine {
    account;
    debit;
    credit;
    description;
};
exports.JournalLine = JournalLine;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Account', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], JournalLine.prototype, "account", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], JournalLine.prototype, "debit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], JournalLine.prototype, "credit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], JournalLine.prototype, "description", void 0);
exports.JournalLine = JournalLine = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], JournalLine);
let JournalEntry = class JournalEntry {
    journalNumber;
    date;
    description;
    lines;
    status;
    totalDebit;
    totalCredit;
};
exports.JournalEntry = JournalEntry;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], JournalEntry.prototype, "journalNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: () => new Date() }),
    __metadata("design:type", Date)
], JournalEntry.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], JournalEntry.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [JournalLine], required: true }),
    __metadata("design:type", Array)
], JournalEntry.prototype, "lines", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: expense_schema_1.DocStatus, default: expense_schema_1.DocStatus.DRAFT }),
    __metadata("design:type", String)
], JournalEntry.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], JournalEntry.prototype, "totalDebit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], JournalEntry.prototype, "totalCredit", void 0);
exports.JournalEntry = JournalEntry = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], JournalEntry);
exports.JournalEntrySchema = mongoose_1.SchemaFactory.createForClass(JournalEntry);
//# sourceMappingURL=journal-entry.schema.js.map