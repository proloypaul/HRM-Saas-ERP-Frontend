"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Role } from "../types/rbac.types";
import { useDeleteRole, useCloneRole } from "../hooks/useRbac";
import { Can } from "./Can";

interface RoleListTableProps {
  roles: Role[];
}

export function RoleListTable({ roles }: RoleListTableProps) {
  const deleteMutation = useDeleteRole();
  const cloneMutation = useCloneRole();

  const [cloningRole, setCloningRole] = useState<Role | null>(null);
  const [cloneCode, setCloneCode] = useState("");
  const [cloneName, setCloneName] = useState("");

  const handleOpenClone = (role: Role) => {
    setCloningRole(role);
    setCloneCode(`${role.code}_COPY`);
    setCloneName(`${role.name} (Copy)`);
  };

  const handleConfirmClone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cloningRole) return;
    try {
      await cloneMutation.mutateAsync({
        id: cloningRole.id,
        data: {
          newCode: cloneCode.toUpperCase(),
          newName: cloneName,
          newDescription: `Cloned from ${cloningRole.name}`,
        },
      });
      setCloningRole(null);
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to clone role");
    }
  };

  const handleDelete = async (role: Role) => {
    if (role.isSystem) {
      alert("System roles cannot be deleted.");
      return;
    }
    if (role.memberCount > 0) {
      alert(`Cannot delete role '${role.name}'. It is assigned to ${role.memberCount} member(s).`);
      return;
    }
    if (confirm(`Are you sure you want to permanently delete custom role '${role.name}'?`)) {
      try {
        await deleteMutation.mutateAsync(role.id);
      } catch (err: any) {
        alert(err.response?.data?.message || "Failed to delete role");
      }
    }
  };

  return (
    <>
      <div className="border rounded-xl bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b bg-muted/40 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="py-3.5 px-4">Role Name & Code</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Assigned Users</th>
                <th className="py-3.5 px-4">Granted Permissions</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {roles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No roles configured for this workspace.
                  </td>
                </tr>
              ) : (
                roles.map((r) => (
                  <tr key={r.id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-foreground">{r.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">{r.code}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      {r.isSystem ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                          System Role
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
                          Custom Role
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-foreground">{r.memberCount}</span>
                      <span className="text-xs text-muted-foreground ml-1">member(s)</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-xs bg-muted px-2 py-0.5 rounded text-foreground font-medium">
                        {r.permissions.length} perms
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {r.isActive ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-rose-500 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500"></span> Inactive
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <Link
                        href={`/dashboard/settings/roles/${r.id}`}
                        className="text-xs px-2.5 py-1.5 rounded border bg-background hover:bg-muted text-foreground transition font-medium inline-block"
                      >
                        {r.isSystem ? "View Perms" : "Edit Role"}
                      </Link>

                      <Can permission="role.create">
                        <button
                          type="button"
                          onClick={() => handleOpenClone(r)}
                          className="text-xs px-2.5 py-1.5 rounded border bg-background hover:bg-muted text-foreground transition font-medium"
                        >
                          Clone
                        </button>
                      </Can>

                      {!r.isSystem && (
                        <Can permission="role.delete">
                          <button
                            type="button"
                            disabled={deleteMutation.isPending || r.memberCount > 0}
                            onClick={() => handleDelete(r)}
                            className="text-xs px-2.5 py-1.5 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition font-medium disabled:opacity-40"
                          >
                            Delete
                          </button>
                        </Can>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Clone Role Modal */}
      {cloningRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-card border rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold tracking-tight">
              Clone Role: {cloningRole.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              This will create a new custom role pre-populated with all {cloningRole.permissions.length} permissions from {cloningRole.name}.
            </p>

            <form onSubmit={handleConfirmClone} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  New Role Code
                </label>
                <input
                  type="text"
                  required
                  pattern="^[A-Z0-9_]{3,50}$"
                  title="Uppercase letters, numbers, and underscores only"
                  value={cloneCode}
                  onChange={(e) => setCloneCode(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-background font-mono"
                  placeholder="CUSTOM_ROLE_CODE"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  New Role Name
                </label>
                <input
                  type="text"
                  required
                  value={cloneName}
                  onChange={(e) => setCloneName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-background"
                  placeholder="Role Display Name"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCloningRole(null)}
                  className="px-4 py-2 border rounded-lg text-sm text-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={cloneMutation.isPending}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
                >
                  {cloneMutation.isPending ? "Cloning..." : "Create Cloned Role"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
