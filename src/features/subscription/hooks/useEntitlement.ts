"use client";

import { useEntitlementSummary } from "./useSubscription";

export function useEntitlement() {
  const { data: entitlement, isLoading, isError, error } = useEntitlementSummary();

  const isFeatureEnabled = (featureCode: string): boolean => {
    if (!entitlement || !entitlement.features) return false;
    return !!entitlement.features[featureCode.toUpperCase()];
  };

  const getFeatureLimit = (featureCode: string): number => {
    if (!entitlement || !entitlement.limits) return 0;
    const limit = entitlement.limits[featureCode.toUpperCase()];
    return limit !== undefined ? limit : 0;
  };

  const getFeatureUsage = (featureCode: string): number => {
    if (!entitlement || !entitlement.usages) return 0;
    const usage = entitlement.usages[featureCode.toUpperCase()];
    return usage !== undefined ? usage : 0;
  };

  const isLimitReached = (featureCode: string): boolean => {
    const limit = getFeatureLimit(featureCode);
    if (limit === -1) return false; // Unlimited
    const usage = getFeatureUsage(featureCode);
    return usage >= limit;
  };

  const isSubscriptionActive = (): boolean => {
    return (
      entitlement?.subscriptionStatus === "ACTIVE" ||
      entitlement?.subscriptionStatus === "TRIALING"
    );
  };

  const isSuspended = (): boolean => {
    return entitlement?.subscriptionStatus === "SUSPENDED";
  };

  return {
    entitlement,
    isLoading,
    isError,
    error,
    isFeatureEnabled,
    getFeatureLimit,
    getFeatureUsage,
    isLimitReached,
    isSubscriptionActive,
    isSuspended,
  };
}
