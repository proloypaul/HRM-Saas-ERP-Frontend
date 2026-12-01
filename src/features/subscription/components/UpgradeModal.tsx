"use client";

import React, { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { BillingCycle, Plan } from "../types/subscription.types";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPlan: Plan | null;
  targetCycle: BillingCycle;
  onConfirm: (planId: string, cycle: BillingCycle, immediate: boolean) => Promise<void>;
}

export function UpgradeModal({
  isOpen,
  onClose,
  targetPlan,
  targetCycle,
  onConfirm,
}: UpgradeModalProps) {
  const [immediate, setImmediate] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !targetPlan) return null;

  const price =
    targetCycle === "MONTHLY" ? targetPlan.priceMonthly : targetPlan.priceYearly;

  const handleConfirm = async () => {
    try {
      setLoading(true);
      setError(null);
      await onConfirm(targetPlan.id, targetCycle, immediate);
      onClose();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to update subscription. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h3 className="font-bold text-lg text-foreground">Confirm Plan Change</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Review details before updating your workspace subscription.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground rounded-lg p-1.5 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 text-xs flex items-center gap-2 border border-rose-200 dark:border-rose-800">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="bg-muted/40 p-4 rounded-xl border flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground uppercase font-semibold">
                Selected Plan
              </div>
              <div className="font-bold text-base text-foreground mt-0.5">
                {targetPlan.name}
              </div>
              <div className="text-xs text-muted-foreground capitalize">
                {targetCycle.toLowerCase()} Billing
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-foreground">
                ${price.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">
                per {targetCycle === "MONTHLY" ? "month" : "year"}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-foreground uppercase tracking-wider">
              Activation Options
            </div>
            <label className="flex items-start gap-3 p-3 rounded-xl border cursor-pointer hover:bg-muted/30 transition">
              <input
                type="radio"
                name="immediate_switch"
                checked={immediate}
                onChange={() => setImmediate(true)}
                className="mt-0.5"
              />
              <div className="text-xs">
                <span className="font-bold text-foreground block">
                  Immediate switch (Recommended)
                </span>
                <span className="text-muted-foreground">
                  New quotas and feature entitlements take effect immediately.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border cursor-pointer hover:bg-muted/30 transition">
              <input
                type="radio"
                name="immediate_switch"
                checked={!immediate}
                onChange={() => setImmediate(false)}
                className="mt-0.5"
              />
              <div className="text-xs">
                <span className="font-bold text-foreground block">
                  Switch at the end of current billing period
                </span>
                <span className="text-muted-foreground">
                  Keep existing entitlements until current period ends.
                </span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-4 bg-muted/20 border-t">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-semibold rounded-lg text-foreground hover:bg-muted transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className="px-5 py-2 text-sm font-semibold rounded-lg bg-primary text-primary-foreground shadow hover:bg-primary/90 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : `Confirm ${targetPlan.name}`}
          </button>
        </div>
      </div>
    </div>
  );
}
