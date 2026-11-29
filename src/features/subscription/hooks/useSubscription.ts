"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { subscriptionApi } from "../api/subscriptionApi";
import {
  AssignPlanRequest,
  CancelSubscriptionRequest,
  ChangeSubscriptionPlanRequest,
  CreatePlanRequest,
  UpdatePlanRequest,
} from "../types/subscription.types";

export const SUBSCRIPTION_QUERY_KEYS = {
  publicPlans: ["subscription", "plans", "public"] as const,
  allPlans: ["subscription", "plans", "all"] as const,
  planById: (id: string) => ["subscription", "plans", id] as const,
  mySubscription: ["subscription", "my"] as const,
  myInvoices: ["subscription", "invoices"] as const,
  myUsages: ["subscription", "usages"] as const,
  entitlements: ["subscription", "entitlements"] as const,
  tenantHistory: (tenantId: string) => ["subscription", "history", tenantId] as const,
};

// Tenant Queries
export function useMySubscription() {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.mySubscription,
    queryFn: () => subscriptionApi.getMySubscription(),
  });
}

export function useMyInvoices() {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.myInvoices,
    queryFn: () => subscriptionApi.getMyInvoices(),
  });
}

export function useMyUsages() {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.myUsages,
    queryFn: () => subscriptionApi.getMyUsages(),
  });
}

export function useEntitlementSummary() {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.entitlements,
    queryFn: () => subscriptionApi.getEntitlementSummary(),
  });
}

export function usePublicPlans() {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.publicPlans,
    queryFn: () => subscriptionApi.getPublicPlans(),
  });
}

// Tenant Mutations
export function useChangePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ChangeSubscriptionPlanRequest) =>
      subscriptionApi.changePlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.mySubscription });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.entitlements });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.myUsages });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.myInvoices });
    },
  });
}

export function useCancelSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CancelSubscriptionRequest) =>
      subscriptionApi.cancelSubscription(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.mySubscription });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.entitlements });
    },
  });
}

// Platform Admin Queries & Mutations
export function useAllPlans() {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.allPlans,
    queryFn: () => subscriptionApi.getAllPlans(),
  });
}

export function useCreatePlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePlanRequest) => subscriptionApi.createPlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.allPlans });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.publicPlans });
    },
  });
}

export function useUpdatePlan(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdatePlanRequest) => subscriptionApi.updatePlan(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.allPlans });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.publicPlans });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.planById(id) });
    },
  });
}

export function useDeactivatePlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => subscriptionApi.deactivatePlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.allPlans });
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_QUERY_KEYS.publicPlans });
    },
  });
}

export function useAssignPlanToTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      tenantId,
      payload,
    }: {
      tenantId: string;
      payload: AssignPlanRequest;
    }) => subscriptionApi.assignPlanToTenant(tenantId, payload),
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({
        queryKey: SUBSCRIPTION_QUERY_KEYS.tenantHistory(vars.tenantId),
      });
    },
  });
}

export function useActivateTenantSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tenantId: string) => subscriptionApi.activateTenantSubscription(tenantId),
    onSuccess: (_, tenantId) => {
      queryClient.invalidateQueries({
        queryKey: SUBSCRIPTION_QUERY_KEYS.tenantHistory(tenantId),
      });
    },
  });
}

export function useSuspendTenantSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ tenantId, reason }: { tenantId: string; reason?: string }) =>
      subscriptionApi.suspendTenantSubscription(tenantId, reason),
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({
        queryKey: SUBSCRIPTION_QUERY_KEYS.tenantHistory(vars.tenantId),
      });
    },
  });
}

export function useTenantSubscriptionHistory(tenantId: string) {
  return useQuery({
    queryKey: SUBSCRIPTION_QUERY_KEYS.tenantHistory(tenantId),
    queryFn: () => subscriptionApi.getTenantSubscriptionHistory(tenantId),
    enabled: !!tenantId,
  });
}
