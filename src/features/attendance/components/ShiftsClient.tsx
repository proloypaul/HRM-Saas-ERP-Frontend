"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Layers, Plus, Trash2 } from "lucide-react";
import { useShifts } from "../hooks/useAttendance";
import { attendanceApi } from "../api/attendanceApi";
import { Shift } from "../types/attendance.types";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import { useToast } from "@/components/ui/toast";

export function ShiftsClient() {
  const { data: pageData, isLoading } = useShifts();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const { register, handleSubmit, setValue, reset, formState: { isSubmitting } } = useForm<Partial<Shift>>({
    defaultValues: {
      code: "",
      name: "",
      startTime: "09:00",
      endTime: "18:00",
      breakMinutes: 60,
      graceInMinutes: 15,
      standardWorkMinutes: 480,
    },
  });

  const onSubmit = async (values: Partial<Shift>) => {
    await attendanceApi.createShift(values);
    showToast("Shift created", "success");
    reset({
      code: "",
      name: "",
      startTime: "09:00",
      endTime: "18:00",
      breakMinutes: 60,
      graceInMinutes: 15,
      standardWorkMinutes: 480,
    });
    qc.invalidateQueries({ queryKey: ["attendance", "shifts"] });
  };

  const shifts = pageData?.content ?? [];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Attendance</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <Layers className="w-6 h-6 text-primary" />
          <span>Shift Management</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Create New Shift</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. SHF-DAY)" {...register("code", { required: true })} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="SHF" onGenerate={(c) => setValue("code", c, { shouldDirty: true })} />
          </div>
          <input required placeholder="Shift Name" {...register("name", { required: true })} className="p-2.5 rounded-xl border bg-background" />
          <div className="grid grid-cols-2 gap-2">
            <input required type="time" {...register("startTime", { required: true })} className="p-2.5 rounded-xl border bg-background" />
            <input required type="time" {...register("endTime", { required: true })} className="p-2.5 rounded-xl border bg-background" />
          </div>
        </div>
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{isSubmitting ? "Creating..." : "Create Shift"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card divide-y text-xs">
        {isLoading ? (
          <div className="p-6 text-muted-foreground">Loading shifts...</div>
        ) : shifts.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No shifts configured yet.</div>
        ) : (
          shifts.map((s) => (
            <div key={s.id} className="p-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-foreground">{s.name} ({s.code})</div>
                <div className="text-[11px] text-muted-foreground font-mono">
                  {s.startTime} – {s.endTime} {s.isOvernight ? "• Overnight" : ""} • Grace: {s.graceInMinutes}m • v{s.currentVersion}
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await attendanceApi.deleteShift(s.id);
                  showToast("Shift deleted", "warning");
                  qc.invalidateQueries({ queryKey: ["attendance", "shifts"] });
                }}
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
