"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRoles, useMemberRoles, useAssignMemberRoles } from "@/features/rbac/hooks/useRbac";
import { Role } from "@/features/rbac/types/rbac.types";

interface UserRolesModalProps {
  membershipId: string;
  onClose: () => void;
}

export function UserRolesModal({ membershipId, onClose }: UserRolesModalProps) {
  const { data: roles = [] } = useRoles();
  const { data: memberData, isLoading } = useMemberRoles(membershipId);
  const assignMutation = useAssignMemberRoles();

  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([]);
  const [initialized, setInitialized] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (memberData && !initialized) {
    setSelectedRoleIds(memberData.assignedRoles.map((r: Role) => r.id));
    setInitialized(true);
  }

  const toggleRole = (roleId: string) => {
    setSelectedRoleIds((prev) =>
      prev.includes(roleId) ? prev.filter((id) => id !== roleId) : [...prev, roleId]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      await assignMutation.mutateAsync({
        membershipId,
        data: { roleIds: selectedRoleIds },
      });
      onClose();
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          "Failed to assign roles. You cannot delegate permissions that exceed your authority."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card border rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4">
        <div>
          <h3 className="text-lg font-bold tracking-tight">Assign Roles to Member</h3>
          {isLoading ? (
            <p className="text-xs text-muted-foreground animate-pulse">Loading member details...</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              User: <span className="font-semibold text-foreground">{memberData?.fullName}</span> ({memberData?.email})
            </p>
          )}
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {roles.map((r) => {
              const isChecked = selectedRoleIds.includes(r.id);
              return (
                <label
                  key={r.id}
                  className={`flex items-start gap-3 p-3 rounded-lg border transition cursor-pointer ${
                    isChecked
                      ? "bg-primary/5 border-primary/50 text-foreground"
                      : "bg-background border-border/80 hover:bg-muted/40 text-muted-foreground"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleRole(r.id)}
                    className="mt-1 h-4 w-4 rounded border-border text-primary"
                  />
                  <div className="space-y-0.5 text-xs flex-1">
                    <div className="font-semibold text-foreground flex items-center justify-between">
                      <span>{r.name}</span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {r.permissions.length} perms
                      </span>
                    </div>
                    {r.description && <p className="text-muted-foreground">{r.description}</p>}
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-sm text-foreground hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={assignMutation.isPending || isLoading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
            >
              {assignMutation.isPending ? "Saving..." : "Save Role Assignments"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
