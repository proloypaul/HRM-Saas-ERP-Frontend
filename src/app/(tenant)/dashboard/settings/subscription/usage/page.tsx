"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldAlert, Sparkles, Zap } from "lucide-react";
import {
  useEntitlementSummary,
  useMySubscription,
  useMyUsages,
} from "@/features/subscription/hooks/useSubscription";
import { UsageProgressBar } from "@/features/subscription/components/UsageProgressBar";
import { SubscriptionBadge } from "@/features/subscription/components/SubscriptionBadge";

export default function TenantSubscriptionUsagePage() {
  const { data: subscription, isLoading: subLoading } = useMySubscription();
  const { data: usages = [], isLoading: usagesLoading } = useMyUsages();
  const { data: entitlement, isLoading: entLoading } = useEntitlementSummary();

  const loading = subLoading || usagesLoading || entLoading;

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-muted rounded w-1/4" />
        <div className="h-64 bg-muted rounded-2xl" />
      </div>
    );
  }

  const limits = entitlement?.limits || {};
  const currentFeatures = entitlement?.features || {};

  // Human readable labels for known feature codes
  const getFeatureLabel = (code: string) => {
    switch (code) {
      case "MAX_EMPLOYEES":
        return "Employee Headcount";
      case "STORAGE_GB":
        return "File Storage";
      case "MAX_DEPARTMENTS":
        return "Departments / Divisions";
      case "API_RATE_LIMIT":
        return "API Requests per Minute";
      case "MODULE_PAYROLL":
        return "Payroll Management Module";
      case "MODULE_RECRUITMENT":
        return "Applicant Tracking & Recruitment";
      case "MODULE_PERFORMANCE":
        return "Appraisal & Performance Management";
      case "CUSTOM_ROLES":
        return "Custom RBAC Roles Creation";
      default:
        return code.replace(/_/g, " ").toLowerCase();
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5">
        <div>
          <Link
            href="/dashboard/settings/subscription"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium mb-2 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Subscription</span>
          </Link>
          <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500" />
            <span>Resource Usage & Entitlements</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time tracking of workspace quotas, employee caps, and enabled functional modules.
          </p>
        </div>

        {subscription && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Active Plan:</span>
            <span className="text-xs font-bold text-foreground">
              {subscription.plan.name}
            </span>
            <SubscriptionBadge status={subscription.status} />
          </div>
        )}
      </div>

      {/* Numeric Limits & Usage Meters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Usage Quotas & Limits</h2>
          <Link
            href="/dashboard/settings/subscription"
            className="text-xs text-primary font-semibold hover:underline"
          >
            Need more capacity? Upgrade Plan
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(limits).map(([code, limitValue]) => {
            // Find current value from usages or summary
            const matchedUsage = usages.find(
              (u) => u.featureCode.toUpperCase() === code.toUpperCase()
            );
            const currentVal = matchedUsage
              ? matchedUsage.currentValue
              : entitlement?.usages?.[code] || 0;

            const unit = code.includes("STORAGE") ? "GB" : "";

            return (
              <UsageProgressBar
                key={code}
                label={getFeatureLabel(code)}
                featureCode={code}
                currentValue={currentVal}
                limitValue={limitValue}
                unit={unit}
              />
            );
          })}
        </div>
      </div>

      {/* Functional Feature Entitlements Matrix */}
      <div className="space-y-4 pt-4 border-t">
        <div>
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Module Entitlements Matrix</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Boolean modules included or restricted in your active subscription tier.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(currentFeatures).map(([code, isEnabled]) => (
            <div
              key={code}
              className={`p-4 rounded-xl border flex items-start gap-3 transition ${
                isEnabled
                  ? "bg-card border-border"
                  : "bg-muted/30 border-dashed border-border opacity-60"
              }`}
            >
              {isEnabled ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-muted-foreground/60 shrink-0 mt-0.5" />
              )}
              <div className="text-xs min-w-0">
                <div className="font-bold text-foreground truncate">
                  {getFeatureLabel(code)}
                </div>
                <div className="font-mono text-[10px] text-muted-foreground mt-0.5">
                  {code}
                </div>
                <div className="mt-2">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                      isEnabled
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isEnabled ? "Included" : "Upgrade Required"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
