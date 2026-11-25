"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useRole, usePermissionsCatalog, useUpdateRole } from "@/features/rbac/hooks/useRbac";
import { PermissionMatrix } from "@/features/rbac/components/PermissionMatrix";

export default function RoleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const roleId = params?.id as string;

  const { data: role, isLoading: isRoleLoading } = useRole(roleId);
  const { data: catalog = [], isLoading: isCatalogLoading } = usePermissionsCatalog();
  const updateMutation = useUpdateRole();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (role) {
      setName(role.name);
      setDescription(role.description || "");
      setIsActive(role.isActive);
      setSelectedPermissions(role.permissions || []);
    }
  }, [role]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      await updateMutation.mutateAsync({
        id: roleId,
        data: {
          name: name.trim(),
          description: description.trim(),
          isActive,
          permissions: selectedPermissions,
        },
      });
      setSuccessMsg("Role updated successfully! Active user permissions have been invalidated.");
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          "Failed to update role. Please check your delegation authority."
      );
    }
  };

  if (isRoleLoading) {
    return (
      <div className="container mx-auto py-12 px-4 max-w-5xl text-center text-sm text-muted-foreground">
        Loading role details...
      </div>
    );
  }

  if (!role) {
    return (
      <div className="container mx-auto py-12 px-4 max-w-5xl text-center space-y-4">
        <p className="text-sm text-rose-600">Role not found.</p>
        <Link href="/dashboard/settings/roles" className="text-sm text-primary hover:underline">
          ← Back to roles
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/dashboard/settings/roles" className="hover:underline">
              Roles & Permissions
            </Link>
            <span>/</span>
            <span>{role.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">{role.name}</h1>
            {role.isSystem ? (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                System Protected Role
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
                Custom Workspace Role
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            Code: {role.code} • Assigned Members: {role.memberCount}
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-xl">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-6 border rounded-xl bg-card shadow-sm space-y-4">
          <h2 className="text-base font-semibold">Role Profile</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Role Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-background"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Status
              </label>
              <label className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  disabled={role.isSystem}
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-primary"
                />
                <span className="text-sm font-medium">Role is active</span>
                {role.isSystem && (
                  <span className="text-xs text-muted-foreground">(Cannot deactivate system roles)</span>
                )}
              </label>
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
              className="w-full px-3 py-2 text-sm border rounded-lg bg-background"
            />
          </div>
        </div>

        {/* Permissions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Configured Permissions</h2>
              <p className="text-xs text-muted-foreground">
                Assigned: {selectedPermissions.length} operations
              </p>
            </div>
          </div>

          {isCatalogLoading ? (
            <div className="p-8 text-center text-sm text-muted-foreground border rounded-xl bg-card animate-pulse">
              Loading permissions...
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
            disabled={updateMutation.isPending}
            className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition shadow-sm disabled:opacity-50"
          >
            {updateMutation.isPending ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
