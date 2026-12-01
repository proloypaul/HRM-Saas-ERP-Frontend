"use client";

import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { useEntitlement } from "../hooks/useEntitlement";

interface FeatureGateProps {
  featureCode: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  showUpgradePrompt?: boolean;
}

export function FeatureGate({
  featureCode,
  children,
  fallback = null,
  showUpgradePrompt = true,
}: FeatureGateProps) {
  const { isFeatureEnabled, isSuspended, isLoading } = useEntitlement();

  if (isLoading) {
    return <div className="animate-pulse bg-muted/40 h-20 rounded-lg" />;
  }

  if (isSuspended()) {
    return (
      <div className="border border-rose-300 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 rounded-xl p-6 text-center space-y-3">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-600 mb-1">
          <Lock className="w-6 h-6" />
        </div>
        <h3 className="font-semibold text-rose-950 dark:text-rose-200">
          Workspace Subscription Suspended
        </h3>
        <p className="text-sm text-rose-800 dark:text-rose-300 max-w-md mx-auto">
          Access to this feature is temporarily unavailable due to a suspended subscription. Please contact your administrator or renew your subscription.
        </p>
        <div>
          <Link
            href="/dashboard/settings/subscription"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition"
          >
            Review Subscription Status
          </Link>
        </div>
      </div>
    );
  }

  const enabled = isFeatureEnabled(featureCode);

  if (!enabled) {
    if (fallback) return <>{fallback}</>;

    if (showUpgradePrompt) {
      return (
        <div className="border border-dashed border-primary/30 bg-primary/5 rounded-xl p-8 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-base text-foreground">
              Feature Upgrade Required
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mt-1">
              The <span className="font-semibold text-foreground">{featureCode}</span> module is not included in your workspace’s current plan.
            </p>
          </div>
          <div>
            <Link
              href="/dashboard/settings/subscription"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium shadow hover:bg-primary/90 transition"
            >
              Upgrade Your Plan
            </Link>
          </div>
        </div>
      );
    }

    return null;
  }

  return <>{children}</>;
}
