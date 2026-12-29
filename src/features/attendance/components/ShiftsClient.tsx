"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Layers, Plus, Trash2 } from "lucide-react";
import { useShifts } from "../hooks/useAttendance";
import { useBranches } from "@/features/organization/hooks/useOrganization";
import { attendanceApi, attendanceExtendedApi } from "../api/attendanceApi";
import { Shift } from "../types/attendance.types";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import { useToast } from "@/components/ui/toast";

function computeWorkMinutes(startTime?: string, endTime?: string, breakMins = 0): number {
  if (!startTime || !endTime) return 480;
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  if (Number.isNaN(sh) || Number.isNaN(eh)) return 480;
  let total = eh * 60 + em - (sh * 60 + sm);
  if (total <= 0) total += 24 * 60;
  return Math.max(1, total - (breakMins || 0));
}

export function ShiftsClient() {
  const { data: pageData, isLoading } = useShifts();
  const { data: branches = [] } = useBranches();
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [editingShift, setEditingShift] = useState<Shift | null>(null);

  const { register, handleSubmit, setValue, watch, reset, formState: { isSubmitting } } = useForm<Partial<Shift>>({
    defaultValues: {
      branchId: "",
      code: "",
      name: "",
      description: "",
      startTime: "09:00",
      endTime: "18:00",
      breakMinutes: 60,
      graceInMinutes: 15,
      graceOutMinutes: 0,
      standardWorkMinutes: 480,
      isActive: true,
    },
  });

  const startTime = watch("startTime");
  const endTime = watch("endTime");
  const breakMinutes = watch("breakMinutes");

  useEffect(() => {
    setValue("standardWorkMinutes", computeWorkMinutes(startTime, endTime, Number(breakMinutes || 0)));
  }, [startTime, endTime, breakMinutes, setValue]);

  const onSubmit = async (values: Partial<Shift>) => {
    const payload = {
      ...values,
      branchId: values.branchId || undefined,
      breakMinutes: Number(values.breakMinutes ?? 60),
      graceInMinutes: Number(values.graceInMinutes ?? 15),
      graceOutMinutes: Number(values.graceOutMinutes ?? 0),
      standardWorkMinutes: Number(values.standardWorkMinutes ?? 480),
      isActive: Boolean(values.isActive ?? true),
    };

    if (editingShift) {
      await attendanceExtendedApi.updateShift(editingShift.id, payload);
      showToast("Shift updated (new version created)", "success");
      setEditingShift(null);
    } else {
      await attendanceApi.createShift(payload);
      showToast("Shift created", "success");
    }

    reset({
      branchId: "",
      code: "",
      name: "",
      description: "",
      startTime: "09:00",
      endTime: "18:00",
      breakMinutes: 60,
      graceInMinutes: 15,
      graceOutMinutes: 0,
      standardWorkMinutes: 480,
      isActive: true,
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
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sm">{editingShift ? `Edit Shift (${editingShift.code})` : "Create New Shift"}</h2>
          {editingShift && (
            <button type="button" onClick={() => { setEditingShift(null); reset(); }} className="text-muted-foreground hover:underline">
              Cancel Edit
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. SHF-DAY)" {...register("code", { required: true })} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="SHF" onGenerate={(c) => setValue("code", c, { shouldDirty: true })} />
          </div>
          <input required placeholder="Shift Name *" {...register("name", { required: true })} className="p-2.5 rounded-xl border bg-background" />
          <select {...register("branchId")} className="p-2.5 rounded-xl border bg-background">
            <option value="">All Branches (Tenant-wide)</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-muted-foreground block mb-1">Start Time *</label>
              <input required type="time" {...register("startTime", { required: true })} className="w-full p-2 rounded-xl border bg-background" />
            </div>
            <div>
              <label className="text-[11px] text-muted-foreground block mb-1">End Time *</label>
              <input required type="time" {...register("endTime", { required: true })} className="w-full p-2 rounded-xl border bg-background" />
            </div>
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Break (mins)</label>
            <input type="number" min={0} {...register("breakMinutes")} className="w-full p-2 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Standard Work (mins)</label>
            <input type="number" min={1} {...register("standardWorkMinutes")} className="w-full p-2 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Grace In (mins)</label>
            <input type="number" min={0} {...register("graceInMinutes")} className="w-full p-2 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Grace Out (mins)</label>
            <input type="number" min={0} {...register("graceOutMinutes")} className="w-full p-2 rounded-xl border bg-background" />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" {...register("isActive")} />
              <span>Active</span>
            </label>
          </div>
        </div>
        <input placeholder="Description (optional)" {...register("description")} className="w-full p-2.5 rounded-xl border bg-background" />
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{isSubmitting ? "Saving..." : editingShift ? "Update Shift" : "Create Shift"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card divide-y text-xs">
        {isLoading ? (
          <div className="p-6 text-muted-foreground">Loading shifts...</div>
        ) : shifts.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No shifts configured yet.</div>
        ) : (
          shifts.map((s) => (
            <div key={s.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-foreground">
                  {s.name} ({s.code}) • {s.branchName || "Tenant-wide"} •{" "}
                  <span className={s.isActive ? "text-emerald-600" : "text-rose-600"}>
                    {s.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <div className="text-[11px] text-muted-foreground font-mono">
                  {s.startTime} – {s.endTime} {s.isOvernight ? "• Overnight" : ""} • Work: {s.standardWorkMinutes}m • Break: {s.breakMinutes}m • Grace In/Out: {s.graceInMinutes}m/{s.graceOutMinutes}m • v{s.currentVersion}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingShift(s);
                    reset({
                      branchId: s.branchId || "",
                      code: s.code,
                      name: s.name,
                      description: s.description || "",
                      startTime: s.startTime,
                      endTime: s.endTime,
                      breakMinutes: s.breakMinutes,
                      graceInMinutes: s.graceInMinutes,
                      graceOutMinutes: s.graceOutMinutes,
                      standardWorkMinutes: s.standardWorkMinutes,
                      isActive: s.isActive,
                    });
                  }}
                  className="px-2.5 py-1 rounded-lg border hover:bg-muted font-semibold"
                >
                  Edit
                </button>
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
            </div>
          ))
        )}
      </div>
    </div>
  );
}
