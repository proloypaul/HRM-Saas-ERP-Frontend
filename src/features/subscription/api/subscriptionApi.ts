import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import {
  AssignPlanRequest,
  CancelSubscriptionRequest,
  ChangeSubscriptionPlanRequest,
  CreatePlanRequest,
  EntitlementSummary,
  Plan,
  Subscription,
  SubscriptionInvoice,
  SubscriptionUsage,
  UpdatePlanRequest,
} from "../types/subscription.types";

export const subscriptionApi = {
  // Public & Catalog
  getPublicPlans: async () => {
    const res = await apiClient.get<ApiResponse<Plan[]>>(
      endpoints.v1.subscription.publicPlans()
    );
    return res.data.data;
  },

  getPlanByCode: async (code: string) => {
    const res = await apiClient.get<ApiResponse<Plan>>(
      endpoints.v1.subscription.planByCode(code)
    );
    return res.data.data;
  },

  // Platform Admin - Plans
  getAllPlans: async () => {
    const res = await apiClient.get<ApiResponse<Plan[]>>(
      endpoints.v1.platform.plans.list()
    );
    return res.data.data;
  },

  getPlanById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<Plan>>(
      endpoints.v1.platform.plans.byId(id)
    );
    return res.data.data;
  },

  createPlan: async (payload: CreatePlanRequest) => {
    const res = await apiClient.post<ApiResponse<Plan>>(
      endpoints.v1.platform.plans.create(),
      payload
    );
    return res.data.data;
  },

  updatePlan: async (id: string, payload: UpdatePlanRequest) => {
    const res = await apiClient.put<ApiResponse<Plan>>(
      endpoints.v1.platform.plans.update(id),
      payload
    );
    return res.data.data;
  },

  deactivatePlan: async (id: string) => {
    const res = await apiClient.delete<ApiResponse<void>>(
      endpoints.v1.platform.plans.deactivate(id)
    );
    return res.data.data;
  },

  // Platform Admin - Subscriptions
  assignPlanToTenant: async (tenantId: string, payload: AssignPlanRequest) => {
    const res = await apiClient.post<ApiResponse<Subscription>>(
      endpoints.v1.platform.subscriptions.assign(tenantId),
      payload
    );
    return res.data.data;
  },

  activateTenantSubscription: async (tenantId: string) => {
    const res = await apiClient.post<ApiResponse<Subscription>>(
      endpoints.v1.platform.subscriptions.activate(tenantId)
    );
    return res.data.data;
  },

  suspendTenantSubscription: async (tenantId: string, reason?: string) => {
    const res = await apiClient.post<ApiResponse<Subscription>>(
      endpoints.v1.platform.subscriptions.suspend(tenantId, reason)
    );
    return res.data.data;
  },

  getTenantSubscriptionHistory: async (tenantId: string) => {
    const res = await apiClient.get<ApiResponse<Subscription[]>>(
      endpoints.v1.platform.subscriptions.history(tenantId)
    );
    return res.data.data;
  },

  // Tenant Workspace APIs
  getMySubscription: async () => {
    const res = await apiClient.get<ApiResponse<Subscription>>(
      endpoints.v1.subscription.mySubscription()
    );
    return res.data.data;
  },

  changePlan: async (payload: ChangeSubscriptionPlanRequest) => {
    const res = await apiClient.post<ApiResponse<Subscription>>(
      endpoints.v1.subscription.changePlan(),
      payload
    );
    return res.data.data;
  },

  cancelSubscription: async (payload: CancelSubscriptionRequest) => {
    const res = await apiClient.post<ApiResponse<Subscription>>(
      endpoints.v1.subscription.cancel(),
      payload
    );
    return res.data.data;
  },

  getMyInvoices: async () => {
    const res = await apiClient.get<ApiResponse<SubscriptionInvoice[]>>(
      endpoints.v1.subscription.invoices()
    );
    return res.data.data;
  },

  getMyUsages: async () => {
    const res = await apiClient.get<ApiResponse<SubscriptionUsage[]>>(
      endpoints.v1.subscription.usages()
    );
    return res.data.data;
  },

  getEntitlementSummary: async () => {
    const res = await apiClient.get<ApiResponse<EntitlementSummary>>(
      endpoints.v1.subscription.entitlements()
    );
    return res.data.data;
  },
};
