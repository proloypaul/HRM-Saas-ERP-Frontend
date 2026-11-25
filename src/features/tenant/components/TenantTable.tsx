"use client";

import React from "react";
import Link from "next/link";
import { Tenant } from "../types";
import { TenantStatusBadge } from "./TenantStatusBadge";

interface TenantTableProps {
  tenants: Tenant[];
  onSuspend: (id: string) => void;
  onActivate: (id: string) => void;
  isActionLoading?: boolean;
}

export const TenantTable: React.FC<TenantTableProps> = ({
  tenants,
  onSuspend,
  onActivate,
  isActionLoading,
}) => {
  if (!tenants || tenants.length === 0) {
    return (
      <div className="p-12 text-center border rounded-lg bg-card text-muted-foreground">
        No tenants found. Register a company to get started.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border rounded-lg bg-card shadow-sm">
      <table className="w-full text-sm text-left">
        <thead className="text-xs uppercase bg-muted/50 border-b text-muted-foreground">
          <tr>
            <th className="px-6 py-4">Company</th>
            <th className="px-6 py-4">Slug & Domains</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Contact</th>
            <th className="px-6 py-4">Created</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {tenants.map((t) => (
            <tr key={t.id} className="hover:bg-muted/30 transition-colors">
              <td className="px-6 py-4 font-medium text-foreground">
                <Link
                  href={`/platform-admin/tenants/${t.id}`}
                  className="hover:underline text-primary font-semibold"
                >
                  {t.name}
                </Link>
                {t.legalName && (
                  <p className="text-xs text-muted-foreground">{t.legalName}</p>
                )}
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs bg-muted px-2 py-0.5 rounded w-fit">
                    {t.slug}
                  </span>
                  {t.domains?.map((d) => (
                    <span
                      key={d.id}
                      className="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <span className={d.verified ? "text-emerald-600" : "text-amber-500"}>
                        ●
                      </span>
                      {d.domain}
                      {d.primary && <span className="text-[10px] text-primary">(Primary)</span>}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-6 py-4">
                <TenantStatusBadge status={t.status} />
              </td>
              <td className="px-6 py-4 text-xs text-muted-foreground">
                <p>{t.companyEmail}</p>
                {t.phone && <p>{t.phone}</p>}
              </td>
              <td className="px-6 py-4 text-xs text-muted-foreground">
                {new Date(t.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-right space-x-2">
                <Link
                  href={`/platform-admin/tenants/${t.id}`}
                  className="px-3 py-1.5 text-xs font-medium border rounded hover:bg-muted"
                >
                  Manage
                </Link>
                {t.status === "ACTIVE" ? (
                  <button
                    disabled={isActionLoading}
                    onClick={() => onSuspend(t.id)}
                    className="px-3 py-1.5 text-xs font-medium text-rose-600 border border-rose-200 rounded hover:bg-rose-50 disabled:opacity-50"
                  >
                    Suspend
                  </button>
                ) : t.status === "SUSPENDED" ? (
                  <button
                    disabled={isActionLoading}
                    onClick={() => onActivate(t.id)}
                    className="px-3 py-1.5 text-xs font-medium text-emerald-600 border border-emerald-200 rounded hover:bg-emerald-50 disabled:opacity-50"
                  >
                    Activate
                  </button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
