"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Plus, ShieldCheck } from "lucide-react";
import { useAttendancePolicies, useOvertimePolicies } from "../hooks/useAttendance";
import { useBranches } from "@/features/organization/hooks/useOrganization";
import { attendanceExtendedApi } from "../api/attendanceApi";
import { AttendancePolicy, OvertimePolicy } from "../types/attendance.types";
import { useToast } from "@/components/ui/toast";

export function AttendancePoliciesClient() {
  const { data: attPolicies = [] } = useAttendancePolicies();
  const { data: otPolicies = [] } = useOvertimePolicies();
  const { data: branches = [] } = useBranches();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const attForm = useForm<Partial<AttendancePolicy>>({
    defaultValues: {
      branchId: "",
      name: "",
      isDefault: false,
      allowMultipleCheckIns: false,
      requireApprovalForAdjustment: true,
      autoCheckoutHours: 12,
      halfDayThresholdMinutes: 240,
      absentThresholdMinutes: 120,
    },
  });

  const otForm = useForm<Partial<OvertimePolicy>>({
    defaultValues: {
      branchId: "",
      name: "",
      calculationType: "DAILY",
      dailyThresholdMinutes: 30,
      maxDailyOvertimeMinutes: 240,
      roundingIncrementMinutes: 15,
      isDefault: false,
    },
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12 text-xs">
      <div className="border-b pb-5">
        <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Attendance</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-primary" />
          <span>Attendance & Overtime Policies</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Policy */}
        <div className="space-y-4">
          <form
            onSubmit={attForm.handleSubmit(async (v) => {
              await attendanceExtendedApi.createAttendancePolicy({ ...v, branchId: v.branchId || undefined });
              showToast("Attendance policy created", "success");
              attForm.reset();
              qc.invalidateQueries({ queryKey: ["attendance", "attendance-policies"] });
            })}
            className="bg-card border rounded-2xl p-5 space-y-3"
          >
            <h2 className="font-bold text-sm">Create Attendance Policy</h2>
            <input required placeholder="Policy Name *" {...attForm.register("name", { required: true })} className="w-full p-2 rounded-xl border bg-background" />
            <select {...attForm.register("branchId")} className="w-full p-2 rounded-xl border bg-background">
              <option value="">All Branches (Tenant-wide)</option>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <div><label className="text-[11px] text-muted-foreground">Auto Out (h)</label><input type="number" {...attForm.register("autoCheckoutHours")} className="w-full p-2 rounded-xl border bg-background" /></div>
              <div><label className="text-[11px] text-muted-foreground">Half Day (m)</label><input type="number" {...attForm.register("halfDayThresholdMinutes")} className="w-full p-2 rounded-xl border bg-background" /></div>
              <div><label className="text-[11px] text-muted-foreground">Absent (m)</label><input type="number" {...attForm.register("absentThresholdMinutes")} className="w-full p-2 rounded-xl border bg-background" /></div>
            </div>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-1.5"><input type="checkbox" {...attForm.register("isDefault")} /><span>Default</span></label>
              <label className="flex items-center gap-1.5"><input type="checkbox" {...attForm.register("allowMultipleCheckIns")} /><span>Multiple Check-ins</span></label>
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
              <Plus className="w-4 h-4" /><span>Save Policy</span>
            </button>
          </form>

          <div className="border rounded-2xl bg-card divide-y">
            {attPolicies.map((p) => (
              <div key={p.id} className="p-3.5">
                <div className="font-bold">{p.name} • {p.branchName || "Tenant-wide"} {p.isDefault ? "• Default" : ""}</div>
                <div className="text-muted-foreground">Multi-punch: {p.allowMultipleCheckIns ? "Yes" : "No"} • Auto-out: {p.autoCheckoutHours ?? "—"}h</div>
              </div>
            ))}
          </div>
        </div>

        {/* Overtime Policy */}
        <div className="space-y-4">
          <form
            onSubmit={otForm.handleSubmit(async (v) => {
              await attendanceExtendedApi.createOvertimePolicy({ ...v, branchId: v.branchId || undefined });
              showToast("Overtime policy created", "success");
              otForm.reset();
              qc.invalidateQueries({ queryKey: ["attendance", "overtime-policies"] });
            })}
            className="bg-card border rounded-2xl p-5 space-y-3"
          >
            <h2 className="font-bold text-sm">Create Overtime Policy</h2>
            <input required placeholder="Overtime Policy Name *" {...otForm.register("name", { required: true })} className="w-full p-2 rounded-xl border bg-background" />
            <select {...otForm.register("branchId")} className="w-full p-2 rounded-xl border bg-background">
              <option value="">All Branches (Tenant-wide)</option>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <div><label className="text-[11px] text-muted-foreground">Threshold (m)</label><input type="number" {...otForm.register("dailyThresholdMinutes")} className="w-full p-2 rounded-xl border bg-background" /></div>
              <div><label className="text-[11px] text-muted-foreground">Max Daily (m)</label><input type="number" {...otForm.register("maxDailyOvertimeMinutes")} className="w-full p-2 rounded-xl border bg-background" /></div>
              <div><label className="text-[11px] text-muted-foreground">Rounding (m)</label><input type="number" {...otForm.register("roundingIncrementMinutes")} className="w-full p-2 rounded-xl border bg-background" /></div>
            </div>
            <label className="flex items-center gap-1.5"><input type="checkbox" {...otForm.register("isDefault")} /><span>Default</span></label>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
              <Plus className="w-4 h-4" /><span>Save Overtime Policy</span>
            </button>
          </form>

          <div className="border rounded-2xl bg-card divide-y">
            {otPolicies.map((p) => (
              <div key={p.id} className="p-3.5">
                <div className="font-bold">{p.name} • {p.branchName || "Tenant-wide"} {p.isDefault ? "• Default" : ""}</div>
                <div className="text-muted-foreground">Threshold: {p.dailyThresholdMinutes}m • Max: {p.maxDailyOvertimeMinutes ?? "—"}m</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
