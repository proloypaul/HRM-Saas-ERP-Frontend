"use client";

import React from "react";
import Link from "next/link";
import { useRoles } from "@/features/rbac/hooks/useRbac";
import { RoleListTable } from "@/features/rbac/components/RoleListTable";
import { Can } from "@/features/rbac/components/Can";

export default function RolesSettingsPage() {
  const { data: roles = [], isLoading, error } = useRoles();

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Roles & Permissions</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure custom organizational roles, permission matrices, and operational delegation.
          </p>
        </div>

        <Can permission="role.create">
          <Link
            href="/dashboard/settings/roles/create"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition shadow-sm"
          >
            + Create Custom Role
          </Link>
        </Can>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-sm text-muted-foreground border rounded-xl bg-card animate-pulse">
          Loading workspace roles...
        </div>
      ) : error ? (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl">
          Failed to load roles. Ensure the backend is running and you have `role.view` permission.
        </div>
      ) : (
        <RoleListTable roles={roles} />
      )}
    </div>
  );
}
