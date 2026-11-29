export type FeatureType = "BOOLEAN" | "NUMERIC_LIMIT";
export type SubscriptionStatus =
  | "TRIALING"
  | "ACTIVE"
  | "PAST_DUE"
  | "SUSPENDED"
  | "CANCELLED"
  | "EXPIRED";
export type BillingCycle = "MONTHLY" | "YEARLY";
export type InvoiceStatus = "PAID" | "PENDING" | "OVERDUE" | "FAILED" | "VOID";

export interface PlanFeature {
  id: string;
  featureCode: string;
  name: string;
  description?: string;
  featureType: FeatureType;
  limitValue?: number;
  isEnabled: boolean;
  metadata?: string;
}

export interface Plan {
  id: string;
  code: string;
  name: string;
  description?: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  trialPeriodDays: number;
  isActive: boolean;
  isPublic: boolean;
  sortOrder: number;
  features: PlanFeature[];
  createdAt: string;
  updatedAt?: string;
}

export interface Subscription {
  id: string;
  tenantId: string;
  tenantName: string;
  plan: Plan;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  trialEndsAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  cancelAtPeriodEnd: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface SubscriptionInvoice {
  id: string;
  invoiceNumber: string;
  billingCycle: BillingCycle;
  subtotalAmount: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  currency: string;
  status: InvoiceStatus;
  periodStart: string;
  periodEnd: string;
  dueDate: string;
  paidAt?: string;
  paymentMethod?: string;
  invoicePdfUrl?: string;
  createdAt: string;
}

export interface SubscriptionUsage {
  id: string;
  featureCode: string;
  currentValue: number;
  allocatedLimit: number;
  periodStart: string;
  periodEnd: string;
}

export interface EntitlementSummary {
  planCode: string;
  planName: string;
  subscriptionStatus: SubscriptionStatus;
  features: Record<string, boolean>;
  limits: Record<string, number>;
  usages: Record<string, number>;
}

export interface CreatePlanFeatureRequest {
  featureCode: string;
  name: string;
  description?: string;
  featureType: FeatureType;
  limitValue?: number;
  isEnabled: boolean;
  metadata?: string;
}

export interface CreatePlanRequest {
  code: string;
  name: string;
  description?: string;
  priceMonthly: number;
  priceYearly: number;
  currency?: string;
  trialPeriodDays?: number;
  isActive?: boolean;
  isPublic?: boolean;
  sortOrder?: number;
  features: CreatePlanFeatureRequest[];
}

export interface UpdatePlanRequest {
  name: string;
  description?: string;
  priceMonthly: number;
  priceYearly: number;
  trialPeriodDays?: number;
  isActive?: boolean;
  isPublic?: boolean;
  sortOrder?: number;
  features: CreatePlanFeatureRequest[];
}

export interface AssignPlanRequest {
  planId: string;
  billingCycle: BillingCycle;
  startTrial?: boolean;
}

export interface ChangeSubscriptionPlanRequest {
  newPlanId: string;
  billingCycle: BillingCycle;
  immediate: boolean;
}

export interface CancelSubscriptionRequest {
  immediately: boolean;
  reason: string;
}
