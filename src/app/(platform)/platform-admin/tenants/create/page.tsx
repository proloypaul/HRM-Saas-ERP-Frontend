"use client";

import React from "react";
import Link from "next/link";
import { CreateTenantForm } from "@/features/tenant/components/CreateTenantForm";

export default function CreateTenantPage() {
  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl space-y-6">
      <div>
        <Link
          href="/platform-admin/tenants"
          className="text-xs text-muted-foreground hover:text-foreground mb-2 inline-block"
        >
          ← Back to Tenants
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Register New Tenant
        </h1>
        <p className="text-sm text-muted-foreground">
          Provision a company account and establish its dedicated subdomain routing
        </p>
      </div>

      <CreateTenantForm />
    </div>
  );
}
