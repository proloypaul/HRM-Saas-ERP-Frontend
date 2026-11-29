"use client";

import React, { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { BillingCycle, Plan } from "../types/subscription.types";

interface PlanComparisonCardsProps {
  plans: Plan[];
  currentPlanCode?: string;
  onSelectPlan: (plan: Plan, cycle: BillingCycle) => void;
  isLoading?: boolean;
}

export function PlanComparisonCards({
  plans,
  currentPlanCode,
  onSelectPlan,
  isLoading = false,
}: PlanComparisonCardsProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("MONTHLY");

  const sortedPlans = [...plans].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  return (
    <div className="space-y-8">
      {/* Billing Cycle Toggle */}
      <div className="flex justify-center items-center">
        <div className="flex items-center bg-muted/60 p-1 rounded-xl border border-border">
          <button
            type="button"
            onClick={() => setBillingCycle("MONTHLY")}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${
              billingCycle === "MONTHLY"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle("YEARLY")}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition flex items-center gap-1.5 ${
              billingCycle === "YEARLY"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>Annual Billing</span>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-bold">
              Save ~17%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sortedPlans.map((plan) => {
          const isCurrent = currentPlanCode === plan.code;
          const isPopular = plan.code === "PRO";
          const price =
            billingCycle === "MONTHLY" ? plan.priceMonthly : plan.priceYearly;

          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 flex flex-col justify-between border transition-all duration-200 ${
                isPopular
                  ? "border-primary shadow-md bg-card ring-1 ring-primary/30"
                  : isCurrent
                  ? "border-emerald-500/60 bg-emerald-50/20 dark:bg-emerald-950/10"
                  : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Most Popular
                </div>
              )}

              {isCurrent && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  Current Plan
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 min-h-[32px]">
                    {plan.description || "Essential SaaS capabilities for modern organizations."}
                  </p>
                </div>

                <div className="pt-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-foreground">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      /{billingCycle === "MONTHLY" ? "mo" : "yr"}
                    </span>
                  </div>
                  {plan.trialPeriodDays > 0 && (
                    <div className="text-xs text-primary font-medium mt-1">
                      {plan.trialPeriodDays}-day free trial included
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 space-y-2.5">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Features Included:
                  </div>
                  <ul className="space-y-2 text-xs">
                    {plan.features?.map((f) => {
                      const isLimit = f.featureType === "NUMERIC_LIMIT";
                      const limitDisplay =
                        f.limitValue === -1 || f.limitValue == null
                          ? "Unlimited"
                          : f.limitValue.toLocaleString();

                      return (
                        <li key={f.id || f.featureCode} className="flex items-center gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              f.isEnabled || isLimit
                                ? "text-emerald-500"
                                : "text-muted-foreground/40"
                            }`}
                          />
                          <span
                            className={
                              f.isEnabled || isLimit
                                ? "text-foreground font-medium"
                                : "text-muted-foreground line-through opacity-70"
                            }
                          >
                            {f.name || f.featureCode}
                            {isLimit && (
                              <span className="text-primary font-bold ml-1">
                                ({limitDisplay})
                              </span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  disabled={isCurrent || isLoading}
                  onClick={() => onSelectPlan(plan, billingCycle)}
                  className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition ${
                    isCurrent
                      ? "bg-muted text-muted-foreground cursor-default"
                      : isPopular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                  }`}
                >
                  {isCurrent ? "Active Plan" : "Choose " + plan.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
