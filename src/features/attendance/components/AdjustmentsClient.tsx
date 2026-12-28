"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, FileCheck, X } from "lucide-react";
import { useAdjustments } from "../hooks/useAttendance";
import { attendanceApi } from "../api/attendanceApi";
import { useToast } from "@/components/ui/toast";

interface AdjustmentFormValues {
  attendanceDate: string;
  reason: string;
}

export function AdjustmentsClient() {
  const { data: pageData, isLoading } = useAdjustments();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<AdjustmentFormValues>({
    defaultValues: {
      attendanceDate: new Date().toISOString().slice(0, 10),
      reason: "",
    },
  });

  const onSubmit = async (values: AdjustmentFormValues) => {
    await attendanceApi.submitAdjustment(values);
    showToast("Adjustment request submitted", "success");
    reset({ attendanceDate: new Date().toISOString().slice(0, 10), reason: "" });
    qc.invalidateQueries({ queryKey: ["attendance", "adjustments"] });
  };

  const handleReview = async (id: string, approve: boolean) => {
    await attendanceApi.reviewAdjustment(id, approve);
    showToast(approve ? "Adjustment approved" : "Adjustment rejected", approve ? "success" : "warning");
    qc.invalidateQueries({ queryKey: ["attendance", "adjustments"] });
  };

  const items = pageData?.content ?? [];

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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input required type="date" {...register("attendanceDate", { required: true })} className="p-2.5 rounded-xl border bg-background" />
          <input required placeholder="Reason for adjustment..." {...register("reason", { required: true })} className="sm:col-span-2 p-2.5 rounded-xl border bg-background" />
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
                <div className="text-muted-foreground">{a.reason} • <span className="font-semibold">{a.status}</span></div>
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
