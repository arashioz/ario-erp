export declare class CreateCustomerDto {
    name: string;
    phone: string;
    address?: string;
    customerType?: 'retail' | 'wholesale';
    discountPercent?: number;
    planWholesalePercentage?: number;
    planRetailPercentage?: number;
    salesPlan?: string | null;
    notes?: string;
}
export declare class UpdateCustomerDto {
    name?: string;
    phone?: string;
    address?: string;
    customerType?: 'retail' | 'wholesale';
    discountPercent?: number;
    planWholesalePercentage?: number;
    planRetailPercentage?: number;
    salesPlan?: string | null;
    notes?: string;
    isActive?: boolean;
    grade?: 'regular' | 'silver' | 'golden';
    gradeMode?: 'auto' | 'manual';
}
