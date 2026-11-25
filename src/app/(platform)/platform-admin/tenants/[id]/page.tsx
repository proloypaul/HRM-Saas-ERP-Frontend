"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTenant, useSuspendTenant, useActivateTenant } from "@/features/tenant/hooks/useTenants";
import { TenantStatusBadge } from "@/features/tenant/components/TenantStatusBadge";
import { DomainManagementCard } from "@/features/tenant/components/DomainManagementCard";

export default function TenantDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: tenant, isLoading, error } = useTenant(id);
  const suspendMutation = useSuspendTenant();
  const activateMutation = useActivateTenant();

  if (isLoading) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-5xl">
        <div className="p-12 text-center text-sm text-muted-foreground border rounded-lg bg-card animate-pulse">
          Loading company details...
        </div>
      </div>
    );
  }

  if (error || !tenant) {
    return (
      <div className="container mx-auto py-8 px-4 max-w-5xl">
        <div className="p-6 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg">
          Company not found or failed to load.
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/platform-admin/tenants"
            className="text-xs text-muted-foreground hover:text-foreground mb-2 inline-block"
          >
            ← Back to Tenants
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {tenant.name}
            </h1>
            <TenantStatusBadge status={tenant.status} />
          </div>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">
            Slug: {tenant.slug} | ID: {tenant.id}
          </p>
        </div>

        <div className="space-x-2">
          {tenant.status === "ACTIVE" ? (
            <button
              onClick={() => suspendMutation.mutate(tenant.id)}
              disabled={suspendMutation.isPending}
              className="px-3 py-1.5 text-xs font-medium text-rose-600 border border-rose-200 rounded hover:bg-rose-50 disabled:opacity-50"
            >
              Suspend Tenant
            </button>
          ) : tenant.status === "SUSPENDED" ? (
            <button
              onClick={() => activateMutation.mutate(tenant.id)}
              disabled={activateMutation.isPending}
              className="px-3 py-1.5 text-xs font-medium text-emerald-600 border border-emerald-200 rounded hover:bg-emerald-50 disabled:opacity-50"
            >
              Activate Tenant
            </button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border rounded-lg p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-semibold text-foreground border-b pb-2">
            Company Information
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <span className="text-muted-foreground block">Legal Name:</span>
              <span className="font-medium">{tenant.legalName || "—"}</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Email:</span>
              <span className="font-medium">{tenant.companyEmail}</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Phone:</span>
              <span className="font-medium">{tenant.phone || "—"}</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Timezone & Currency:</span>
              <span className="font-medium">{tenant.timezone} ({tenant.currency})</span>
            </div>
            <div>
              <span className="text-muted-foreground block">Registered On:</span>
              <span className="font-medium">{new Date(tenant.createdAt).toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <DomainManagementCard tenantId={tenant.id} domains={tenant.domains || []} />
        </div>
      </div>
    </div>
  );
}
