"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AlertCircle, Calendar, CreditCard, Layers, ShieldCheck, Zap } from "lucide-react";
import {
  useCancelSubscription,
  useChangePlan,
  useMyInvoices,
  useMySubscription,
  usePublicPlans,
} from "@/features/subscription/hooks/useSubscription";
import { SubscriptionBadge } from "@/features/subscription/components/SubscriptionBadge";
import { PlanComparisonCards } from "@/features/subscription/components/PlanComparisonCards";
import { InvoiceTable } from "@/features/subscription/components/InvoiceTable";
import { BillingCycle, Plan } from "@/features/subscription/types/subscription.types";

const UpgradeModal = dynamic(
  () => import("@/features/subscription/components/UpgradeModal").then((m) => m.UpgradeModal),
  { ssr: false }
);

const CancelModal = dynamic(
  () => import("@/features/subscription/components/CancelModal").then((m) => m.CancelModal),
  { ssr: false }
);

export default function TenantSubscriptionPage() {
  const { data: subscription, isLoading: subLoading, refetch: refetchSub } = useMySubscription();
  const { data: publicPlans = [], isLoading: plansLoading } = usePublicPlans();
  const { data: invoices = [], isLoading: invoicesLoading } = useMyInvoices();

  const changePlanMutation = useChangePlan();
  const cancelPlanMutation = useCancelSubscription();

  // Modals state
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState<Plan | null>(null);
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>("MONTHLY");
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const handleSelectPlan = (plan: Plan, cycle: BillingCycle) => {
    setSelectedPlanForUpgrade(plan);
    setSelectedCycle(cycle);
    setIsUpgradeModalOpen(true);
  };

  const handleConfirmChangePlan = async (
    planId: string,
    cycle: BillingCycle,
    immediate: boolean
  ) => {
    await changePlanMutation.mutateAsync({
      newPlanId: planId,
      billingCycle: cycle,
      immediate,
    });
    refetchSub();
  };

  const handleConfirmCancel = async (reason: string, immediately: boolean) => {
    await cancelPlanMutation.mutateAsync({
      reason,
      immediately,
    });
    refetchSub();
  };

  if (subLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-muted rounded w-1/4" />
        <div className="h-44 bg-muted rounded-2xl" />
        <div className="h-96 bg-muted rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5">
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight">
            Subscription & Billing
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your workspace SaaS subscription tier, quotas, and billing invoices.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/settings/subscription/usage"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-card border text-sm font-semibold hover:bg-muted transition shadow-sm"
          >
            <Zap className="w-4 h-4 text-amber-500" />
            <span>View Live Usages</span>
          </Link>
        </div>
      </div>

      {/* Current Subscription Card */}
      {subscription ? (
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                  Current Workspace Plan
                </span>
                <SubscriptionBadge status={subscription.status} />
              </div>
              <div className="flex items-baseline gap-3">
                <h2 className="text-3xl font-extrabold text-foreground">
                  {subscription.plan.name}
                </h2>
                <span className="text-sm text-muted-foreground font-mono">
                  ({subscription.plan.code})
                </span>
              </div>
              <p className="text-xs text-muted-foreground max-w-xl">
                {subscription.plan.description || "Essential capabilities active for this company."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-muted/40 p-4 rounded-xl border">
              <div>
                <div className="text-xs text-muted-foreground uppercase font-semibold">
                  Billing Cycle
                </div>
                <div className="font-bold text-sm text-foreground capitalize mt-0.5">
                  {subscription.billingCycle.toLowerCase()} Billing
                </div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-border" />
              <div>
                <div className="text-xs text-muted-foreground uppercase font-semibold">
                  Renews / Expires
                </div>
                <div className="font-bold text-sm text-foreground mt-0.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>
                    {subscription.currentPeriodEnd
                      ? new Date(subscription.currentPeriodEnd).toLocaleDateString()
                      : "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Cancellation Notice if pending */}
          {subscription.cancelAtPeriodEnd && (
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200 text-xs flex items-center gap-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>
                Your subscription is scheduled to cancel at the end of the billing period (
                {new Date(subscription.currentPeriodEnd).toLocaleDateString()}). You will lose access to premium modules then.
              </span>
            </div>
          )}

          {/* Feature Highlights Grid */}
          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Included Plan Entitlements:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {subscription.plan.features?.map((f) => {
                const isLimit = f.featureType === "NUMERIC_LIMIT";
                const limitVal =
                  f.limitValue === -1 || f.limitValue == null
                    ? "Unlimited"
                    : f.limitValue.toLocaleString();

                return (
                  <div
                    key={f.featureCode}
                    className="p-3 rounded-xl border bg-background/50 flex items-center gap-2.5"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <div className="truncate text-xs">
                      <div className="font-semibold text-foreground truncate">
                        {f.name || f.featureCode}
                      </div>
                      <div className="text-muted-foreground text-[11px]">
                        {isLimit ? limitVal : f.isEnabled ? "Enabled" : "Disabled"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-muted-foreground">
              Workspace ID: <span className="font-mono text-foreground">{subscription.tenantId}</span>
            </div>
            {subscription.status !== "CANCELLED" && !subscription.cancelAtPeriodEnd && (
              <button
                type="button"
                onClick={() => setIsCancelModalOpen(true)}
                className="text-xs text-rose-600 hover:text-rose-700 hover:underline font-semibold"
              >
                Cancel Subscription
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center border rounded-2xl bg-card space-y-3">
          <Layers className="w-8 h-8 text-muted-foreground mx-auto" />
          <h3 className="font-bold text-foreground">No Active Subscription</h3>
          <p className="text-xs text-muted-foreground">
            Please choose a plan below to activate workspace features and employee seats.
          </p>
        </div>
      )}

      {/* Available Plans Catalog for Upgrading/Downgrading */}
      <div className="space-y-4 pt-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Available SaaS Plans</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Switch plans anytime. Quotas and feature entitlements will adjust seamlessly.
          </p>
        </div>

        {plansLoading ? (
          <div className="h-64 bg-muted rounded-2xl animate-pulse" />
        ) : (
          <PlanComparisonCards
            plans={publicPlans}
            currentPlanCode={subscription?.plan?.code}
            onSelectPlan={handleSelectPlan}
            isLoading={changePlanMutation.isPending}
          />
        )}
      </div>

      {/* Billing Invoices History */}
      <div className="space-y-4 pt-6 border-t">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>Invoices & Billing History</span>
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Review generated billing receipts and invoice settlement records.
            </p>
          </div>
        </div>

        {invoicesLoading ? (
          <div className="h-32 bg-muted rounded-xl animate-pulse" />
        ) : (
          <InvoiceTable invoices={invoices} />
        )}
      </div>

      {/* Modals */}
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        targetPlan={selectedPlanForUpgrade}
        targetCycle={selectedCycle}
        onConfirm={handleConfirmChangePlan}
      />

      <CancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}
