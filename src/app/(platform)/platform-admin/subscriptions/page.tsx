"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle, Clock, History, Search, ShieldAlert, UserCheck } from "lucide-react";
import {
  useActivateTenantSubscription,
  useAllPlans,
  useAssignPlanToTenant,
  useSuspendTenantSubscription,
  useTenantSubscriptionHistory,
} from "@/features/subscription/hooks/useSubscription";
import { useTenants } from "@/features/tenant/hooks/useTenants";
import { SubscriptionBadge } from "@/features/subscription/components/SubscriptionBadge";
import { BillingCycle } from "@/features/subscription/types/subscription.types";

export default function PlatformSubscriptionsPage() {
  const { data: tenantPage, isLoading: tenantsLoading } = useTenants(0, 50);
  const { data: plans = [] } = useAllPlans();

  const assignPlanMutation = useAssignPlanToTenant();
  const activateMutation = useActivateTenantSubscription();
  const suspendMutation = useSuspendTenantSubscription();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);

  // History query for selected tenant
  const { data: history = [], isLoading: historyLoading } = useTenantSubscriptionHistory(
    selectedTenantId || ""
  );

  // Assign Plan Form state
  const [assignPlanId, setAssignPlanId] = useState("");
  const [assignCycle, setAssignCycle] = useState<BillingCycle>("MONTHLY");
  const [assignTrial, setAssignTrial] = useState(false);
  const [assignSuccess, setAssignSuccess] = useState<string | null>(null);

  const tenants = tenantPage?.content || [];
  const filteredTenants = tenants.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssignPlan = async (tenantId: string) => {
    if (!assignPlanId) return;
    try {
      await assignPlanMutation.mutateAsync({
        tenantId,
        payload: {
          planId: assignPlanId,
          billingCycle: assignCycle,
          startTrial: assignTrial,
        },
      });
      setAssignSuccess("Plan successfully assigned!");
      setTimeout(() => setAssignSuccess(null), 3000);
    } catch {
      alert("Failed to assign plan");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b pb-5">
        <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
          <History className="w-6 h-6 text-primary" />
          <span>Tenant Subscriptions Ledger</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Global multi-tenant subscription management, manual overrides, activation, and suspension.
        </p>
      </div>

      {/* Main Grid: Tenants & Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Tenant Directory */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search workspaces by name or slug..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border bg-card focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div className="border rounded-2xl bg-card overflow-hidden divide-y divide-border max-h-[600px] overflow-y-auto">
            {tenantsLoading ? (
              <div className="p-4 text-xs text-muted-foreground animate-pulse">Loading tenants...</div>
            ) : filteredTenants.length === 0 ? (
              <div className="p-4 text-xs text-muted-foreground text-center">No tenants found</div>
            ) : (
              filteredTenants.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedTenantId(t.id);
                    setAssignPlanId(plans[0]?.id || "");
                  }}
                  className={`w-full text-left p-3.5 transition flex items-center justify-between ${
                    selectedTenantId === t.id
                      ? "bg-primary/10 border-l-4 border-l-primary"
                      : "hover:bg-muted/40"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-bold text-foreground text-xs truncate">{t.name}</div>
                    <div className="text-[11px] font-mono text-muted-foreground">{t.slug}</div>
                  </div>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.status === "ACTIVE"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {t.status}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Tenant Subscription Ledger & Actions */}
        <div className="lg:col-span-2 space-y-6">
          {selectedTenantId ? (
            <>
              {/* Tenant Actions Card */}
              <div className="p-6 rounded-2xl border bg-card space-y-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-foreground">
                      Subscription Control Panel
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Target Workspace ID: <span className="font-mono">{selectedTenantId}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => activateMutation.mutate(selectedTenantId)}
                      disabled={activateMutation.isPending}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Activate</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const reason = prompt("Enter suspension reason:", "Payment overdue or Terms violation");
                        if (reason) {
                          suspendMutation.mutate({ tenantId: selectedTenantId, reason });
                        }
                      }}
                      disabled={suspendMutation.isPending}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Suspend</span>
                    </button>
                  </div>
                </div>

                {assignSuccess && (
                  <div className="p-3 rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>{assignSuccess}</span>
                  </div>
                )}

                {/* Assign Plan Form */}
                <div className="p-4 rounded-xl border bg-muted/20 space-y-3">
                  <div className="text-xs font-semibold text-foreground uppercase tracking-wider">
                    Direct Plan Assignment Override
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <select
                      value={assignPlanId}
                      onChange={(e) => setAssignPlanId(e.target.value)}
                      className="text-xs p-2 rounded-lg border bg-background"
                    >
                      {plans.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (${p.priceMonthly}/mo)
                        </option>
                      ))}
                    </select>

                    <select
                      value={assignCycle}
                      onChange={(e) => setAssignCycle(e.target.value as BillingCycle)}
                      className="text-xs p-2 rounded-lg border bg-background"
                    >
                      <option value="MONTHLY">Monthly Billing</option>
                      <option value="YEARLY">Yearly Billing</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleAssignPlan(selectedTenantId)}
                      disabled={assignPlanMutation.isPending}
                      className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold shadow hover:bg-primary/90 transition disabled:opacity-50"
                    >
                      {assignPlanMutation.isPending ? "Assigning..." : "Apply Plan"}
                    </button>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={assignTrial}
                      onChange={(e) => setAssignTrial(e.target.checked)}
                      className="rounded text-primary"
                    />
                    <span>Start in TRIALING state (uses plan trial days)</span>
                  </label>
                </div>
              </div>

              {/* Subscription History Audit Log */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>Subscription History & Audit Log</span>
                  </h4>
                </div>

                {historyLoading ? (
                  <div className="h-32 bg-muted rounded-xl animate-pulse" />
                ) : history.length === 0 ? (
                  <div className="p-6 border rounded-xl text-center text-xs text-muted-foreground bg-card">
                    No prior subscription history recorded for this workspace.
                  </div>
                ) : (
                  <div className="border rounded-xl bg-card overflow-hidden divide-y divide-border">
                    {history.map((sub) => (
                      <div key={sub.id} className="p-4 flex items-center justify-between text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-foreground">{sub.plan.name}</span>
                            <SubscriptionBadge status={sub.status} />
                          </div>
                          <div className="text-muted-foreground mt-0.5">
                            Period: {new Date(sub.currentPeriodStart).toLocaleDateString()} –{" "}
                            {new Date(sub.currentPeriodEnd).toLocaleDateString()}
                          </div>
                          {sub.cancellationReason && (
                            <div className="text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>Reason: {sub.cancellationReason}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-right text-muted-foreground">
                          <div>Created {new Date(sub.createdAt).toLocaleDateString()}</div>
                          <div className="capitalize">{sub.billingCycle.toLowerCase()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-12 text-center border rounded-2xl bg-card space-y-2">
              <History className="w-8 h-8 text-muted-foreground mx-auto" />
              <h3 className="font-bold text-foreground">No Workspace Selected</h3>
              <p className="text-xs text-muted-foreground">
                Select a tenant workspace from the left pane to view subscriptions, manage billing status, and apply overrides.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
