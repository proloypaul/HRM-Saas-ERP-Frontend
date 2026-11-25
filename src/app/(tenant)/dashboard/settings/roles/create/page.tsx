"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePermissionsCatalog, useRoles, useCreateRole } from "@/features/rbac/hooks/useRbac";
import { PermissionMatrix } from "@/features/rbac/components/PermissionMatrix";

export default function CreateRolePage() {
  const router = useRouter();
  const { data: catalog = [], isLoading: isCatalogLoading } = usePermissionsCatalog();
  const { data: roles = [] } = useRoles();
  const createMutation = useCreateRole();

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(50);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Template / Role preset copy
  const handleApplyPreset = (sourceRoleId: string) => {
    if (!sourceRoleId) return;
    const selected = roles.find((r) => r.id === sourceRoleId);
    if (selected) {
      setSelectedPermissions(selected.permissions);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (selectedPermissions.length === 0) {
      setErrorMsg("Please grant at least one permission to this custom role.");
      return;
    }

    try {
      await createMutation.mutateAsync({
        code: code.trim().toUpperCase(),
        name: name.trim(),
        description: description.trim(),
        priority,
        permissions: selectedPermissions,
      });
      router.push("/dashboard/settings/roles");
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          "Failed to create role. Please verify your permissions and input."
      );
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/dashboard/settings/roles" className="hover:underline">
              Roles & Permissions
            </Link>
            <span>/</span>
            <span>Create Role</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Create Custom Role</h1>
          <p className="text-sm text-muted-foreground">
            Configure a specialized access level tailored to your company's workflows.
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-6 border rounded-xl bg-card shadow-sm space-y-4">
          <h2 className="text-base font-semibold">General Role Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Role Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                pattern="^[A-Z0-9_]{3,50}$"
                title="Uppercase alphanumeric characters with underscores (3-50 chars)"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. ACCOUNTANT, PAYROLL_OFFICER"
                className="w-full px-3 py-2 text-sm border rounded-lg bg-background font-mono"
              />
              <p className="text-[11px] text-muted-foreground mt-1">
                Unique identifier used by system checks
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Role Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chief Accountant, HR Associate"
                className="w-full px-3 py-2 text-sm border rounded-lg bg-background"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the functional responsibilities assigned to this role..."
              className="w-full px-3 py-2 text-sm border rounded-lg bg-background"
            />
          </div>

          <div className="pt-2 border-t flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-muted-foreground">
                Copy permissions from preset:
              </label>
              <select
                onChange={(e) => handleApplyPreset(e.target.value)}
                defaultValue=""
                className="px-2.5 py-1 text-xs border rounded-lg bg-background text-foreground"
              >
                <option value="" disabled>
                  Select a template...
                </option>
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.permissions.length} perms)
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs font-medium text-muted-foreground">
              Total Granted Permissions:{" "}
              <span className="font-bold text-foreground">
                {selectedPermissions.length}
              </span>
            </div>
          </div>
        </div>

        {/* Permission Matrix */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Permission Matrix</h2>
              <p className="text-xs text-muted-foreground">
                Check specific actions this role is authorized to perform across company modules.
              </p>
            </div>
          </div>

          {isCatalogLoading ? (
            <div className="p-8 text-center text-sm text-muted-foreground border rounded-xl bg-card animate-pulse">
              Loading permission catalog...
            </div>
          ) : (
            <PermissionMatrix
              catalog={catalog}
              selectedPermissions={selectedPermissions}
              onChange={setSelectedPermissions}
            />
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Link
            href="/dashboard/settings/roles"
            className="px-4 py-2 border rounded-lg text-sm text-foreground hover:bg-muted font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition shadow-sm disabled:opacity-50"
          >
            {createMutation.isPending ? "Creating..." : "Save Role"}
          </button>
        </div>
      </form>
    </div>
  );
}
