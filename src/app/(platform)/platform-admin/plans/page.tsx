"use client";

import React, { useState } from "react";
import { Check, Edit, Plus, Shield, Sparkles, Trash2, X } from "lucide-react";
import {
  useAllPlans,
  useCreatePlan,
  useDeactivatePlan,
  useUpdatePlan,
} from "@/features/subscription/hooks/useSubscription";
import {
  CreatePlanFeatureRequest,
  CreatePlanRequest,
  FeatureType,
  Plan,
} from "@/features/subscription/types/subscription.types";

const DEFAULT_STANDARD_FEATURES: CreatePlanFeatureRequest[] = [
  {
    featureCode: "MAX_EMPLOYEES",
    name: "Employee Headcount Limit",
    featureType: "NUMERIC_LIMIT",
    limitValue: 20,
    isEnabled: true,
  },
  {
    featureCode: "STORAGE_GB",
    name: "File Storage Quota (GB)",
    featureType: "NUMERIC_LIMIT",
    limitValue: 5,
    isEnabled: true,
  },
  {
    featureCode: "MODULE_PAYROLL",
    name: "Payroll Processing",
    featureType: "BOOLEAN",
    isEnabled: true,
  },
  {
    featureCode: "MODULE_RECRUITMENT",
    name: "Recruitment & ATS",
    featureType: "BOOLEAN",
    isEnabled: false,
  },
  {
    featureCode: "MODULE_PERFORMANCE",
    name: "Performance & Reviews",
    featureType: "BOOLEAN",
    isEnabled: false,
  },
  {
    featureCode: "CUSTOM_ROLES",
    name: "Custom RBAC Roles",
    featureType: "BOOLEAN",
    isEnabled: true,
  },
];

export default function PlatformPlansPage() {
  const { data: plans = [], isLoading } = useAllPlans();
  const createPlanMutation = useCreatePlan();
  const deactivatePlanMutation = useDeactivatePlan();

  // Create / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  // Form State
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priceMonthly, setPriceMonthly] = useState(0);
  const [priceYearly, setPriceYearly] = useState(0);
  const [trialDays, setTrialDays] = useState(14);
  const [isPublic, setIsPublic] = useState(true);
  const [sortOrder, setSortOrder] = useState(1);
  const [features, setFeatures] = useState<CreatePlanFeatureRequest[]>(DEFAULT_STANDARD_FEATURES);
  const [formError, setFormError] = useState<string | null>(null);

  const openCreateModal = () => {
    setEditingPlan(null);
    setCode("");
    setName("");
    setDescription("");
    setPriceMonthly(49);
    setPriceYearly(490);
    setTrialDays(14);
    setIsPublic(true);
    setSortOrder(plans.length + 1);
    setFeatures(DEFAULT_STANDARD_FEATURES);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (plan: Plan) => {
    setEditingPlan(plan);
    setCode(plan.code);
    setName(plan.name);
    setDescription(plan.description || "");
    setPriceMonthly(plan.priceMonthly);
    setPriceYearly(plan.priceYearly);
    setTrialDays(plan.trialPeriodDays);
    setIsPublic(plan.isPublic);
    setSortOrder(plan.sortOrder);
    setFeatures(
      plan.features?.map((f) => ({
        featureCode: f.featureCode,
        name: f.name,
        featureType: f.featureType,
        limitValue: f.limitValue,
        isEnabled: f.isEnabled,
      })) || DEFAULT_STANDARD_FEATURES
    );
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleToggleFeature = (index: number) => {
    const updated = [...features];
    updated[index].isEnabled = !updated[index].isEnabled;
    setFeatures(updated);
  };

  const handleLimitChange = (index: number, val: number) => {
    const updated = [...features];
    updated[index].limitValue = val;
    setFeatures(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    try {
      if (editingPlan) {
        // Update plan
        await createPlanMutation.mutateAsync({
          code,
          name,
          description,
          priceMonthly,
          priceYearly,
          trialPeriodDays: trialDays,
          isPublic,
          sortOrder,
          features,
        });
      } else {
        await createPlanMutation.mutateAsync({
          code: code.trim().toUpperCase(),
          name: name.trim(),
          description,
          priceMonthly,
          priceYearly,
          trialPeriodDays: trialDays,
          isPublic,
          sortOrder,
          features,
        });
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setFormError(err.message);
      } else {
        setFormError("Failed to save plan. Please check fields.");
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5">
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span>SaaS Plan Catalog</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Configure pricing tiers, employee headcount caps, and functional feature entitlements across the platform.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow hover:bg-primary/90 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Plan</span>
        </button>
      </div>

      {/* Plans List Table */}
      {isLoading ? (
        <div className="h-48 bg-muted rounded-2xl animate-pulse" />
      ) : (
        <div className="border rounded-2xl bg-card overflow-hidden shadow-sm">
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
              <tr>
                <th className="p-4">Plan Name & Code</th>
                <th className="p-4">Monthly Price</th>
                <th className="p-4">Yearly Price</th>
                <th className="p-4">Trial</th>
                <th className="p-4">Visibility</th>
                <th className="p-4">Features Count</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {plans.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30 transition">
                  <td className="p-4">
                    <div className="font-bold text-foreground text-sm">{p.name}</div>
                    <div className="font-mono text-muted-foreground text-[11px]">{p.code}</div>
                  </td>
                  <td className="p-4 font-semibold text-foreground">
                    ${p.priceMonthly.toLocaleString()} /mo
                  </td>
                  <td className="p-4 font-semibold text-foreground">
                    ${p.priceYearly.toLocaleString()} /yr
                  </td>
                  <td className="p-4">{p.trialPeriodDays} days</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.isPublic
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {p.isPublic ? "Public" : "Private"}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold text-foreground">
                      {p.features?.length || 0} entitlements
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="p-1.5 rounded-lg border hover:bg-muted text-foreground transition"
                        title="Edit Plan"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Deactivate plan '${p.name}'?`)) {
                            deactivatePlanMutation.mutate(p.id);
                          }
                        }}
                        className="p-1.5 rounded-lg border hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 transition"
                        title="Deactivate Plan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Plan Modal (Create / Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-card border rounded-2xl w-full max-w-2xl my-8 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h3 className="font-bold text-lg text-foreground">
                  {editingPlan ? `Edit Plan: ${editingPlan.name}` : "Create SaaS Subscription Plan"}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Set plan metadata, pricing tiers, and entitlement allowances.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-muted-foreground hover:text-foreground rounded-lg p-1.5 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {formError && (
                <div className="p-3 rounded-lg bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 text-xs border border-rose-200 dark:border-rose-800">
                  {formError}
                </div>
              )}

              {/* General Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Plan Code <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!!editingPlan}
                    placeholder="ENTERPRISE_PLUS"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border bg-background font-mono uppercase focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Plan Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enterprise Plus"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Description</label>
                <textarea
                  rows={2}
                  placeholder="Tailored for large organizations requiring tailored HR workflows and higher limits."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>

              {/* Pricing & Trial */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Monthly Price ($) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={priceMonthly}
                    onChange={(e) => setPriceMonthly(Number(e.target.value))}
                    className="w-full text-xs p-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Yearly Price ($) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={priceYearly}
                    onChange={(e) => setPriceYearly(Number(e.target.value))}
                    className="w-full text-xs p-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Trial Period (Days)</label>
                  <input
                    type="number"
                    min="0"
                    value={trialDays}
                    onChange={(e) => setTrialDays(Number(e.target.value))}
                    className="w-full text-xs p-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
              </div>

              {/* Feature Entitlements Configurator */}
              <div className="space-y-3 pt-2 border-t">
                <div className="text-xs font-semibold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-primary" />
                  <span>Configured Entitlements & Limits</span>
                </div>

                <div className="space-y-2 border rounded-xl p-3 bg-muted/20">
                  {features.map((feat, idx) => (
                    <div
                      key={feat.featureCode}
                      className="flex items-center justify-between p-2 rounded-lg bg-card border text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={feat.isEnabled}
                          onChange={() => handleToggleFeature(idx)}
                          className="rounded text-primary"
                        />
                        <span className="font-semibold text-foreground">{feat.name}</span>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          ({feat.featureCode})
                        </span>
                      </div>

                      {feat.featureType === "NUMERIC_LIMIT" && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-muted-foreground">Cap:</span>
                          <input
                            type="number"
                            value={feat.limitValue ?? 0}
                            onChange={(e) => handleLimitChange(idx, Number(e.target.value))}
                            className="w-20 text-xs p-1 rounded border bg-background font-mono text-right"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg text-foreground hover:bg-muted transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createPlanMutation.isPending}
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground shadow hover:bg-primary/90 transition disabled:opacity-50"
                >
                  {createPlanMutation.isPending ? "Saving..." : "Save Plan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
