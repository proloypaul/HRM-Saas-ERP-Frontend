"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, FileCheck, X } from "lucide-react";
import { useAdjustments } from "../hooks/useAttendance";
import { useEmployees } from "@/features/employee/hooks/useEmployees";
import { attendanceApi } from "../api/attendanceApi";
import { useToast } from "@/components/ui/toast";

interface AdjustmentFormValues {
  employeeId?: string;
  attendanceDate: string;
  requestedCheckIn?: string;
  requestedCheckOut?: string;
  reason: string;
}

export function AdjustmentsClient() {
  const { data: pageData, isLoading } = useAdjustments();
  const { data: empPage } = useEmployees({ page: 0, size: 100 });
  const qc = useQueryClient();
  const { showToast } = useToast();

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<AdjustmentFormValues>({
    defaultValues: {
      employeeId: "",
      attendanceDate: new Date().toISOString().slice(0, 10),
      requestedCheckIn: "",
      requestedCheckOut: "",
      reason: "",
    },
  });

  const onSubmit = async (values: AdjustmentFormValues) => {
    await attendanceApi.submitAdjustment({
      ...(values.employeeId ? { employeeId: values.employeeId } : {}),
      attendanceDate: values.attendanceDate,
      requestedCheckIn: values.requestedCheckIn ? new Date(values.requestedCheckIn).toISOString() : undefined,
      requestedCheckOut: values.requestedCheckOut ? new Date(values.requestedCheckOut).toISOString() : undefined,
      reason: values.reason,
    });
    showToast("Adjustment request submitted", "success");
    reset({
      employeeId: "",
      attendanceDate: new Date().toISOString().slice(0, 10),
      requestedCheckIn: "",
      requestedCheckOut: "",
      reason: "",
    });
    qc.invalidateQueries({ queryKey: ["attendance", "adjustments"] });
  };

  const handleReview = async (id: string, approve: boolean) => {
    const notes = prompt(approve ? "Approval notes (optional):" : "Rejection reason (optional):") ?? undefined;
    await attendanceApi.reviewAdjustment(id, approve, notes);
    showToast(approve ? "Adjustment approved" : "Adjustment rejected", approve ? "success" : "warning");
    qc.invalidateQueries({ queryKey: ["attendance", "adjustments"] });
  };

  const items = pageData?.content ?? [];
  const employees = empPage?.content ?? [];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Attendance</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <FileCheck className="w-6 h-6 text-primary" />
          <span>Attendance Adjustments</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Request Attendance Adjustment</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Employee (leave blank for self)</label>
            <select {...register("employeeId")} className="w-full p-2.5 rounded-xl border bg-background">
              <option value="">Myself</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>{e.fullName} ({e.employeeCode})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Attendance Date *</label>
            <input required type="date" {...register("attendanceDate", { required: true })} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Requested Check-In</label>
            <input type="datetime-local" {...register("requestedCheckIn")} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Requested Check-Out</label>
            <input type="datetime-local" {...register("requestedCheckOut")} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-muted-foreground block mb-1">Reason *</label>
            <input required placeholder="Reason for adjustment..." {...register("reason", { required: true })} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
        </div>
        <button type="submit" disabled={isSubmitting} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          {isSubmitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>

      <div className="border rounded-2xl bg-card divide-y text-xs">
        {isLoading ? (
          <div className="p-6 text-muted-foreground">Loading adjustment requests...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No adjustment requests found.</div>
        ) : (
          items.map((a) => (
            <div key={a.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold">{a.employeeName} ({a.employeeCode}) • {a.attendanceDate}</div>
                <div className="text-muted-foreground">
                  {a.reason} • <span className="font-semibold">{a.status}</span>
                  {a.requestedCheckIn && ` • In: ${new Date(a.requestedCheckIn).toLocaleString()}`}
                  {a.requestedCheckOut && ` • Out: ${new Date(a.requestedCheckOut).toLocaleString()}`}
                </div>
              </div>
              {a.status === "PENDING" && (
                <div className="flex gap-2">
                  <button type="button" onClick={() => handleReview(a.id, true)} className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700" title="Approve">
                    <Check className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => handleReview(a.id, false)} className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700" title="Reject">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
