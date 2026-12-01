"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { UserRolesModal } from "@/features/rbac/components/UserRolesModal";
import { Can } from "@/features/rbac/components/Can";

export default function WorkspaceUsersPage() {
  const activeTenant = useAuthStore((state) => state.activeTenant);
  const user = useAuthStore((state) => state.user);

  const [assigningMembershipId, setAssigningMembershipId] = useState<string | null>(null);

  // In later HR phases, employees table will query all memberships.
  // For now, displays current active workspace member session with role management trigger.
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Workspace Users & Roles</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage team members and configure multi-role permissions within {activeTenant?.tenantName || "this workspace"}.
          </p>
        </div>

        <Link
          href="/dashboard/settings/roles"
          className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-muted transition"
        >
          Manage Roles Catalog →
        </Link>
      </div>

      <div className="border rounded-xl bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b bg-muted/40 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="py-3.5 px-4">User</th>
                <th className="py-3.5 px-4">Workspace Role</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Joined Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              <tr className="hover:bg-muted/20 transition-colors">
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-foreground">{user?.fullName || "Active Member"}</div>
                  <div className="text-xs text-muted-foreground">{user?.email}</div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap items-center gap-1">
                    {activeTenant?.isOwner && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Owner
                      </span>
                    )}
                    {activeTenant?.roles && activeTenant.roles.length > 0 ? (
                      activeTenant.roles.map((r) => (
                        <span key={r} className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-primary/10 text-primary">
                          {r}
                        </span>
                      ))
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-muted text-muted-foreground">
                        EMPLOYEE
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    {activeTenant?.status || "ACTIVE"}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-xs text-muted-foreground">
                  {activeTenant?.joinedAt ? new Date(activeTenant.joinedAt).toLocaleDateString() : "Active Session"}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <Can permission="role.assign">
                    <button
                      type="button"
                      onClick={() => activeTenant?.membershipId && setAssigningMembershipId(activeTenant.membershipId)}
                      className="text-xs px-2.5 py-1.5 rounded border bg-background hover:bg-muted text-foreground transition font-medium"
                    >
                      Assign Roles
                    </button>
                  </Can>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {assigningMembershipId && (
        <UserRolesModal
          membershipId={assigningMembershipId}
          onClose={() => setAssigningMembershipId(null)}
        />
      )}
    </div>
  );
}
