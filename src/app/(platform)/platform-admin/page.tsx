"use client";

import Link from "next/link";
import { useState } from "react";
import { useTenants, useSuspendTenant, useActivateTenant } from "@/features/tenant/hooks/useTenants";
import { TenantTable } from "@/features/tenant/components/TenantTable";

export default function PlatformAdminHomePage() {
  const [page] = useState(0);
  const { data, isLoading, error } = useTenants(page, 10);
  const suspendMutation = useSuspendTenant();
  const activateMutation = useActivateTenant();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Platform Administration</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Global management of SaaS company workspaces, domains, and subscriptions
          </p>
        </div>
        <Link
          href="/platform-admin/tenants/create"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition shadow-sm"
        >
          + Register New Company
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 border rounded-lg bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            System Scope
          </div>
          <div className="text-2xl font-bold mt-2">Platform Admin</div>
          <p className="text-xs text-muted-foreground mt-1">
            Direct host and multi-tenant management
          </p>
        </div>

        <div className="p-5 border rounded-lg bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            API Documentation
          </div>
          <div className="mt-2">
            <a
              href="http://localhost:9080/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline font-semibold text-base"
            >
              OpenAPI / Swagger ↗
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            REST v1 contract specifications
          </p>
        </div>

        <div className="p-5 border rounded-lg bg-card shadow-sm">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Infrastructure Health
          </div>
          <div className="mt-2">
            <a
              href="http://localhost:9080/actuator/health"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 dark:text-emerald-400 font-semibold text-base hover:underline"
            >
              Spring Actuator Health ↗
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Database & Redis connections
          </p>
        </div>
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Registered Company Workspaces</h2>
          <Link
            href="/platform-admin/tenants"
            className="text-sm text-primary hover:underline font-medium"
          >
            View all tenants →
          </Link>
        </div>
        {isLoading ? (
          <div className="p-8 text-center text-sm text-muted-foreground border rounded-lg bg-card animate-pulse">
            Loading tenants...
          </div>
        ) : error ? (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg">
            Failed to load tenants. Please ensure the backend is running.
          </div>
        ) : (
          <TenantTable
            tenants={data?.content || []}
            onSuspend={(id) => suspendMutation.mutate(id)}
            onActivate={(id) => activateMutation.mutate(id)}
            isActionLoading={suspendMutation.isPending || activateMutation.isPending}
          />
        )}
      </div>
    </div>
  );
}
