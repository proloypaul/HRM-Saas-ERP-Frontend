"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { authApi } from "@/features/auth/api/authApi";

export default function SelectCompanyPage() {
  const router = useRouter();
  const availableTenants = useAuthStore((state) => state.availableTenants);
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSelect = async (tenantId: string) => {
    setSelectedTenantId(tenantId);
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const authResponse = await authApi.switchTenant({ tenantId });
      setAuth(authResponse);
      // Ensure tenant switch timestamp is recorded
      const chosen = availableTenants.find((t) => t.tenantId === tenantId);
      if (chosen) {
        useAuthStore.getState().recordTenantSwitch(chosen);
      }
      router.push("/dashboard");
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to switch company workspace");
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } finally {
      clearAuth();
      router.push("/login");
    }
  };

  return (
    <div className="bg-card p-8 border rounded-xl shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Select your company</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Your account has access to multiple company workspaces. Choose one to continue.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-md">
          {errorMessage}
        </div>
      )}

      <div className="space-y-3">
        {availableTenants.length === 0 ? (
          <div className="text-center py-6 text-sm text-muted-foreground">
            No active company memberships found for this account.
          </div>
        ) : (
          availableTenants.map((membership) => (
            <button
              key={membership.membershipId}
              onClick={() => handleSelect(membership.tenantId)}
              disabled={isSubmitting}
              className="w-full text-left p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition flex items-center justify-between group"
            >
              <div>
                <div className="font-semibold text-base group-hover:text-primary transition">
                  {membership.tenantName}
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  {membership.tenantSlug}.localhost:9080
                </div>
              </div>
              <div className="flex items-center gap-2">
                {membership.isOwner && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-semibold px-1.5 py-0.5 rounded">
                    Owner
                  </span>
                )}
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-medium text-slate-700 dark:text-slate-300">
                  {membership.roles && membership.roles.length > 0 ? membership.roles.join(", ") : "Member"}
                </span>
                <span className="text-primary opacity-0 group-hover:opacity-100 transition">
                  {selectedTenantId === membership.tenantId && isSubmitting ? "..." : "→"}
                </span>
              </div>
            </button>
          ))
        )}
      </div>

      <div className="mt-8 pt-4 border-t flex justify-between items-center text-xs text-muted-foreground">
        <span>Logged in</span>
        <button
          onClick={handleLogout}
          className="text-rose-600 hover:underline font-medium"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
