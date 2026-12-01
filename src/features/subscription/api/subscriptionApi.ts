import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import {
  CancelSubscriptionRequest,
  ChangeSubscriptionPlanRequest,
  EntitlementSummary,
  Plan,
  Subscription,
  SubscriptionInvoice,
  SubscriptionUsage,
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
