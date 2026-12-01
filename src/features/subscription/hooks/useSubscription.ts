"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { subscriptionApi } from "../api/subscriptionApi";
import {
  CancelSubscriptionRequest,
  ChangeSubscriptionPlanRequest,
} from "../types/subscription.types";

export const SUBSCRIPTION_QUERY_KEYS = {
  publicPlans: ["subscription", "plans", "public"] as const,
  mySubscription: ["subscription", "my"] as const,
  myInvoices: ["subscription", "invoices"] as const,
  myUsages: ["subscription", "usages"] as const,
  entitlements: ["subscription", "entitlements"] as const,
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
