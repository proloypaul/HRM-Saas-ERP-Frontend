"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/features/auth/store/useAuthStore";

export default function TenantDashboardPage() {
  const { user, activeTenant, loginTime, registerTime, lastTenantSwitchTime } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const formatTimestamp = (ts: string | null) => {
    if (!ts) return "Not recorded";
    try {
      return new Date(ts).toLocaleString();
    } catch {
      return ts;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-card p-6 border rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Welcome back, {user?.firstName || "User"}!
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Active Workspace:{" "}
              <span className="font-semibold text-foreground">
                {activeTenant?.tenantName || "Default Workspace"}
              </span>{" "}
              ({activeTenant?.tenantSlug || "local"})
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-medium">
              ● Active Session
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">
              Roles: {activeTenant?.roles?.join(", ") || "EMPLOYEE"}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics / Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 border rounded-xl bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Company Memberships
          </div>
          <div className="text-2xl font-bold mt-2">
            {useAuthStore.getState().availableTenants.length || 1}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Available workspaces</p>
        </div>

        <div className="p-5 border rounded-xl bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Email Verified
          </div>
          <div className="text-2xl font-bold mt-2 text-emerald-600 dark:text-emerald-400">
            {user?.isEmailVerified ? "Verified" : "Pending"}
          </div>
          <p className="text-xs text-muted-foreground mt-1">{user?.email}</p>
        </div>

        <div className="p-5 border rounded-xl bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Last Login
          </div>
          <div className="text-sm font-semibold mt-2 text-foreground truncate">
            {formatTimestamp(loginTime)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Stored in persistent session</p>
        </div>

        <div className="p-5 border rounded-xl bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Active Workspace Switch
          </div>
          <div className="text-sm font-semibold mt-2 text-foreground truncate">
            {formatTimestamp(lastTenantSwitchTime)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Workspace transition time</p>
        </div>
      </div>

      {/* HRM SaaS ERP Roadmap / Status */}
      <div className="border rounded-xl p-6 bg-card shadow-sm space-y-4">
        <h2 className="text-lg font-bold">HRM SaaS ERP Development Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 border rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900">
            <div className="font-semibold text-emerald-800 dark:text-emerald-300">
              Phase 01: Architecture Baseline
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Next.js 14 App Router, Spring Boot 3, PostgreSQL, Redis, Flyway baseline.
            </p>
            <span className="inline-block mt-2 text-[10px] font-bold text-emerald-700 uppercase">
              ✓ Completed
            </span>
          </div>

          <div className="p-4 border rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900">
            <div className="font-semibold text-emerald-800 dark:text-emerald-300">
              Phase 02: Multi-Tenancy Management
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Subdomain resolution, N+1 query elimination, cache eviction, platform admin.
            </p>
            <span className="inline-block mt-2 text-[10px] font-bold text-emerald-700 uppercase">
              ✓ Completed
            </span>
          </div>

          <div className="p-4 border rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900">
            <div className="font-semibold text-emerald-800 dark:text-emerald-300">
              Phase 03: Auth & Identity
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Multi-company membership, RTR breach detection, Zustand persistent store.
            </p>
            <span className="inline-block mt-2 text-[10px] font-bold text-emerald-700 uppercase">
              ✓ Completed
            </span>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between text-xs text-muted-foreground border-t">
          <span>Ready for Phase 04: Role-Based Access Control (RBAC) & Permissions</span>
          <Link
            href="/platform-admin"
            className="text-primary hover:underline font-medium"
          >
            Go to Platform Admin Console →
          </Link>
        </div>
      </div>
    </div>
  );
}
