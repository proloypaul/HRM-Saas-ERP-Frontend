import React from "react";
import { SubscriptionStatus } from "../types/subscription.types";

interface SubscriptionBadgeProps {
  status: SubscriptionStatus;
  className?: string;
}

export function SubscriptionBadge({ status, className = "" }: SubscriptionBadgeProps) {
  const getVariantStyles = () => {
    switch (status) {
      case "ACTIVE":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
      case "TRIALING":
        return "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-300 dark:border-sky-800";
      case "PAST_DUE":
        return "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800";
      case "SUSPENDED":
        return "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300 dark:border-rose-800";
      case "CANCELLED":
      case "EXPIRED":
        return "bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 border-neutral-300 dark:border-neutral-800";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getVariantStyles()} ${className}`}
    >
      {status}
    </span>
  );
}
