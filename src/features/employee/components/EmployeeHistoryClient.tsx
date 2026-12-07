"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, History } from "lucide-react";
import { useEmployeeHistory } from "../hooks/useEmployees";

export function EmployeeHistoryClient({ id }: { id: string }) {
  const { data: history, isLoading } = useEmployeeHistory(id);

  if (isLoading) return <div className="h-48 bg-muted rounded-2xl animate-pulse" />;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href={`/dashboard/employees/${id}`} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Employee</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <History className="w-6 h-6 text-primary" />
          <span>Employee Lifecycle History</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="bg-card border rounded-2xl p-5 space-y-3">
          <h2 className="font-bold text-sm">Status History</h2>
          {history?.statusHistories.map((s) => (
            <div key={s.id} className="p-3 rounded-xl border bg-muted/20">
              <div className="font-bold">
                {s.previousStatus ? `${s.previousStatus} → ` : ""}
                {s.newStatus}
              </div>
              <div className="text-muted-foreground mt-0.5">Effective: {s.effectiveDate}</div>
              {s.reason && <div className="text-muted-foreground mt-1">{s.reason}</div>}
            </div>
          ))}
        </div>

        <div className="bg-card border rounded-2xl p-5 space-y-3">
          <h2 className="font-bold text-sm">Employment History</h2>
          {history?.employmentHistories.map((e) => (
            <div key={e.id} className="p-3 rounded-xl border bg-muted/20">
              <div className="font-bold">{e.eventType}</div>
              <div className="text-muted-foreground mt-0.5">
                {[e.departmentName, e.designationTitle, e.branchName].filter(Boolean).join(" • ") || "—"}
              </div>
              <div className="text-muted-foreground mt-0.5">Effective: {e.effectiveDate}</div>
              {e.notes && <div className="text-muted-foreground mt-1">{e.notes}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
