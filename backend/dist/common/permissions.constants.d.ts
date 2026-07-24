export declare const PERMISSIONS: {
    readonly INVOICE_READ: "invoice:read";
    readonly INVOICE_WRITE: "invoice:write";
    readonly INVOICE_ISSUE: "invoice:issue";
    readonly INVOICE_CANCEL: "invoice:cancel";
    readonly INVOICE_APPROVE: "invoice:approve";
    readonly PROFORMA_READ: "proforma:read";
    readonly PROFORMA_WRITE: "proforma:write";
    readonly TAX_READ: "tax:read";
    readonly TAX_WRITE: "tax:write";
    readonly TAX_REPORT: "tax:report";
    readonly MOODIAN_READ: "moodian:read";
    readonly MOODIAN_SUBMIT: "moodian:submit";
    readonly MOODIAN_ADMIN: "moodian:admin";
    readonly ACCOUNTING_READ: "accounting:read";
    readonly ACCOUNTING_WRITE: "accounting:write";
    readonly ACCOUNTING_POST: "accounting:post";
    readonly PAYMENT_READ: "payment:read";
    readonly PAYMENT_WRITE: "payment:write";
    readonly EXPENSE_READ: "expense:read";
    readonly EXPENSE_WRITE: "expense:write";
    readonly REPORT_READ: "report:read";
    readonly AUDIT_READ: "audit:read";
    readonly SETTINGS_WRITE: "settings:write";
    readonly USER_MANAGE: "user:manage";
};
export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
export declare enum SystemRole {
    ADMIN = "admin",
    ACCOUNTING_MANAGER = "accounting_manager",
    ACCOUNTANT = "accountant",
    FINANCE = "finance",
    SALES_MANAGER = "sales_manager",
    WAREHOUSE = "warehouse",
    READ_ONLY = "read_only"
}
export declare const ROLE_PERMISSIONS: Record<SystemRole, PermissionKey[]>;
