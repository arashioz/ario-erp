"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROLE_PERMISSIONS = exports.SystemRole = exports.PERMISSIONS = void 0;
exports.PERMISSIONS = {
    INVOICE_READ: 'invoice:read',
    INVOICE_WRITE: 'invoice:write',
    INVOICE_ISSUE: 'invoice:issue',
    INVOICE_CANCEL: 'invoice:cancel',
    INVOICE_APPROVE: 'invoice:approve',
    PROFORMA_READ: 'proforma:read',
    PROFORMA_WRITE: 'proforma:write',
    TAX_READ: 'tax:read',
    TAX_WRITE: 'tax:write',
    TAX_REPORT: 'tax:report',
    MOODIAN_READ: 'moodian:read',
    MOODIAN_SUBMIT: 'moodian:submit',
    MOODIAN_ADMIN: 'moodian:admin',
    ACCOUNTING_READ: 'accounting:read',
    ACCOUNTING_WRITE: 'accounting:write',
    ACCOUNTING_POST: 'accounting:post',
    PAYMENT_READ: 'payment:read',
    PAYMENT_WRITE: 'payment:write',
    EXPENSE_READ: 'expense:read',
    EXPENSE_WRITE: 'expense:write',
    REPORT_READ: 'report:read',
    AUDIT_READ: 'audit:read',
    SETTINGS_WRITE: 'settings:write',
    USER_MANAGE: 'user:manage',
};
var SystemRole;
(function (SystemRole) {
    SystemRole["ADMIN"] = "admin";
    SystemRole["ACCOUNTING_MANAGER"] = "accounting_manager";
    SystemRole["ACCOUNTANT"] = "accountant";
    SystemRole["FINANCE"] = "finance";
    SystemRole["SALES_MANAGER"] = "sales_manager";
    SystemRole["WAREHOUSE"] = "warehouse";
    SystemRole["READ_ONLY"] = "read_only";
})(SystemRole || (exports.SystemRole = SystemRole = {}));
exports.ROLE_PERMISSIONS = {
    [SystemRole.ADMIN]: Object.values(exports.PERMISSIONS),
    [SystemRole.ACCOUNTING_MANAGER]: [
        exports.PERMISSIONS.INVOICE_READ,
        exports.PERMISSIONS.INVOICE_WRITE,
        exports.PERMISSIONS.INVOICE_ISSUE,
        exports.PERMISSIONS.INVOICE_CANCEL,
        exports.PERMISSIONS.INVOICE_APPROVE,
        exports.PERMISSIONS.PROFORMA_READ,
        exports.PERMISSIONS.PROFORMA_WRITE,
        exports.PERMISSIONS.TAX_READ,
        exports.PERMISSIONS.TAX_WRITE,
        exports.PERMISSIONS.TAX_REPORT,
        exports.PERMISSIONS.MOODIAN_READ,
        exports.PERMISSIONS.MOODIAN_SUBMIT,
        exports.PERMISSIONS.ACCOUNTING_READ,
        exports.PERMISSIONS.ACCOUNTING_WRITE,
        exports.PERMISSIONS.ACCOUNTING_POST,
        exports.PERMISSIONS.PAYMENT_READ,
        exports.PERMISSIONS.PAYMENT_WRITE,
        exports.PERMISSIONS.EXPENSE_READ,
        exports.PERMISSIONS.EXPENSE_WRITE,
        exports.PERMISSIONS.REPORT_READ,
        exports.PERMISSIONS.AUDIT_READ,
    ],
    [SystemRole.ACCOUNTANT]: [
        exports.PERMISSIONS.INVOICE_READ,
        exports.PERMISSIONS.INVOICE_WRITE,
        exports.PERMISSIONS.PROFORMA_READ,
        exports.PERMISSIONS.PROFORMA_WRITE,
        exports.PERMISSIONS.TAX_READ,
        exports.PERMISSIONS.TAX_REPORT,
        exports.PERMISSIONS.MOODIAN_READ,
        exports.PERMISSIONS.ACCOUNTING_READ,
        exports.PERMISSIONS.ACCOUNTING_WRITE,
        exports.PERMISSIONS.ACCOUNTING_POST,
        exports.PERMISSIONS.PAYMENT_READ,
        exports.PERMISSIONS.PAYMENT_WRITE,
        exports.PERMISSIONS.EXPENSE_READ,
        exports.PERMISSIONS.EXPENSE_WRITE,
        exports.PERMISSIONS.REPORT_READ,
    ],
    [SystemRole.FINANCE]: [
        exports.PERMISSIONS.INVOICE_READ,
        exports.PERMISSIONS.TAX_READ,
        exports.PERMISSIONS.TAX_REPORT,
        exports.PERMISSIONS.ACCOUNTING_READ,
        exports.PERMISSIONS.PAYMENT_READ,
        exports.PERMISSIONS.PAYMENT_WRITE,
        exports.PERMISSIONS.EXPENSE_READ,
        exports.PERMISSIONS.EXPENSE_WRITE,
        exports.PERMISSIONS.REPORT_READ,
    ],
    [SystemRole.SALES_MANAGER]: [
        exports.PERMISSIONS.INVOICE_READ,
        exports.PERMISSIONS.INVOICE_WRITE,
        exports.PERMISSIONS.INVOICE_ISSUE,
        exports.PERMISSIONS.PROFORMA_READ,
        exports.PERMISSIONS.PROFORMA_WRITE,
        exports.PERMISSIONS.PAYMENT_READ,
        exports.PERMISSIONS.REPORT_READ,
    ],
    [SystemRole.WAREHOUSE]: [exports.PERMISSIONS.INVOICE_READ, exports.PERMISSIONS.REPORT_READ],
    [SystemRole.READ_ONLY]: [
        exports.PERMISSIONS.INVOICE_READ,
        exports.PERMISSIONS.PROFORMA_READ,
        exports.PERMISSIONS.TAX_READ,
        exports.PERMISSIONS.MOODIAN_READ,
        exports.PERMISSIONS.ACCOUNTING_READ,
        exports.PERMISSIONS.PAYMENT_READ,
        exports.PERMISSIONS.EXPENSE_READ,
        exports.PERMISSIONS.REPORT_READ,
    ],
};
//# sourceMappingURL=permissions.constants.js.map