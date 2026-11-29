"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useRouter } from "next/navigation";

export default function TenantDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, activeTenant, availableTenants, isAuthenticated, clearAuth } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-sm text-muted-foreground animate-pulse">Loading workspace...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row gap-6">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 shrink-0 bg-card border rounded-xl p-5 space-y-6 self-start shadow-sm">
        {/* Workspace Brand / Header */}
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Workspace
          </div>
          <div className="font-bold text-lg text-foreground mt-1 truncate">
            {activeTenant?.tenantName || "HRM ERP Workspace"}
          </div>
          <div className="text-xs text-muted-foreground font-mono truncate">
            {activeTenant ? `${activeTenant.tenantSlug}.localhost:9080` : "Multi-Tenant"}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1 text-sm font-medium">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-semibold transition"
          >
            <span>Overview</span>
          </Link>
          <div className="pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3">
            Core Modules
          </div>
          <div className="space-y-1">
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Employees</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 05</span>
            </span>
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Organization</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 05</span>
            </span>
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Attendance</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 06</span>
            </span>
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Leave</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 07</span>
            </span>
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Payroll</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 08</span>
            </span>
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Recruitment</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 09</span>
            </span>
            <span className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60">
              <span>Performance</span>
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Phase 10</span>
            </span>
          </div>

          <div className="pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3">
            Administration
          </div>
          <div className="space-y-1">
            <Link
              href="/dashboard/settings/subscription"
              className="flex items-center justify-between px-3 py-2 rounded-lg text-foreground hover:bg-muted/60 transition"
            >
              <span>Subscription & Billing</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold px-1.5 py-0.5 rounded">Active</span>
            </Link>
            <Link
              href="/dashboard/settings/roles"
              className="flex items-center justify-between px-3 py-2 rounded-lg text-foreground hover:bg-muted/60 transition"
            >
              <span>Roles & Access</span>
              <span className="text-[10px] bg-primary/10 text-primary font-semibold px-1.5 py-0.5 rounded">Active</span>
            </Link>
            <Link
              href="/dashboard/settings/users"
              className="flex items-center justify-between px-3 py-2 rounded-lg text-foreground hover:bg-muted/60 transition"
            >
              <span>Team & Assignments</span>
              <span className="text-[10px] bg-primary/10 text-primary font-semibold px-1.5 py-0.5 rounded">Active</span>
            </Link>
          </div>
        </nav>

        {/* Company Switcher / User Profile Footer */}
        <div className="pt-4 border-t space-y-3">
          {availableTenants.length > 1 && (
            <Link
              href="/select-company"
              className="w-full block text-center text-xs text-primary font-medium border border-primary/20 rounded-md py-1.5 hover:bg-primary/5 transition"
            >
              ⇄ Switch Company ({availableTenants.length})
            </Link>
          )}

          <div className="flex items-center justify-between text-xs">
            <div className="truncate">
              <div className="font-semibold text-foreground truncate flex items-center gap-1.5">
                <span>{user?.fullName || user?.email || "Guest User"}</span>
                {activeTenant?.isOwner && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-semibold px-1 rounded">
                    Owner
                  </span>
                )}
              </div>
              <div className="text-muted-foreground">
                {activeTenant?.roles && activeTenant.roles.length > 0
                  ? activeTenant.roles.join(", ")
                  : "Member"}
              </div>
            </div>
            <button
              onClick={() => {
                clearAuth();
                router.push("/login");
              }}
              className="text-rose-600 hover:underline shrink-0 font-medium ml-2"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
