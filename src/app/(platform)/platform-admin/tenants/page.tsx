"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTenants, useSuspendTenant, useActivateTenant } from "@/features/tenant/hooks/useTenants";
import { TenantTable } from "@/features/tenant/components/TenantTable";

export default function PlatformTenantsPage() {
  const [page, setPage] = useState(0);
  const { data, isLoading, error } = useTenants(page, 20);
  const suspendMutation = useSuspendTenant();
  const activateMutation = useActivateTenant();

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Tenant Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage SaaS company accounts, environment subdomains, and custom domains
          </p>
        </div>
        <Link
          href="/platform-admin/tenants/create"
          className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 shadow-sm transition-colors"
        >
          + Register Company
        </Link>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-sm text-muted-foreground border rounded-lg bg-card animate-pulse">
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
  );
}
