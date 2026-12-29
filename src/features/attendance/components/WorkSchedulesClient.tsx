"use client";

import React from "react";
import Link from "next/link";
import { useFieldArray, useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, Plus, Trash2 } from "lucide-react";
import { useShifts, useWorkSchedules } from "../hooks/useAttendance";
import { useBranches } from "@/features/organization/hooks/useOrganization";
import { attendanceExtendedApi } from "../api/attendanceApi";
import { DayOfWeek, WorkScheduleDay } from "../types/attendance.types";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import { useToast } from "@/components/ui/toast";

const DAYS: DayOfWeek[] = [
  "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY",
];

interface ScheduleFormValues {
  branchId?: string;
  code: string;
  name: string;
  description?: string;
  isDefault: boolean;
  days: WorkScheduleDay[];
}

export function WorkSchedulesClient() {
  const { data: schedules = [], isLoading } = useWorkSchedules();
  const { data: shiftsPage } = useShifts();
  const { data: branches = [] } = useBranches();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const { register, control, handleSubmit, setValue, reset, formState: { isSubmitting } } = useForm<ScheduleFormValues>({
    defaultValues: {
      branchId: "",
      code: "",
      name: "",
      description: "",
      isDefault: false,
      days: DAYS.map((d) => ({
        dayOfWeek: d,
        isWorkingDay: d !== "SATURDAY" && d !== "SUNDAY",
        shiftId: "",
      })),
    },
  });

  const { fields } = useFieldArray({ control, name: "days" });
  const shifts = shiftsPage?.content ?? [];

  const onSubmit = async (values: ScheduleFormValues) => {
    await attendanceExtendedApi.createSchedule({
      ...values,
      branchId: values.branchId || undefined,
      days: values.days.map((d) => ({
        ...d,
        shiftId: d.shiftId || undefined,
      })),
    });
    showToast("Work schedule created", "success");
    reset();
    qc.invalidateQueries({ queryKey: ["attendance", "schedules"] });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Attendance</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <CalendarDays className="w-6 h-6 text-primary" />
          <span>Work Schedules</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Create Work Schedule</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. SCH-STD)" {...register("code", { required: true })} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="SCH" onGenerate={(c) => setValue("code", c, { shouldDirty: true })} />
          </div>
          <input required placeholder="Schedule Name *" {...register("name", { required: true })} className="p-2.5 rounded-xl border bg-background" />
          <select {...register("branchId")} className="p-2.5 rounded-xl border bg-background">
            <option value="">All Branches (Tenant-wide)</option>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>

        <div className="border rounded-xl p-3 space-y-2 bg-muted/20">
          <div className="font-semibold text-muted-foreground">Weekly Schedule Days</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center justify-between gap-2 p-2 rounded-lg border bg-background">
                <span className="font-semibold w-24">{field.dayOfWeek}</span>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" {...register(`days.${index}.isWorkingDay`)} />
                  <span>Working</span>
                </label>
                <select {...register(`days.${index}.shiftId`)} className="p-1.5 rounded-lg border bg-background text-[11px]">
                  <option value="">Default Shift</option>
                  {shifts.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2 font-semibold">
          <input type="checkbox" {...register("isDefault")} />
          <span>Set as Default Schedule</span>
        </label>

        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{isSubmitting ? "Creating..." : "Create Schedule"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card divide-y text-xs">
        {isLoading ? (
          <div className="p-6 text-muted-foreground">Loading schedules...</div>
        ) : schedules.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No work schedules configured.</div>
        ) : (
          schedules.map((ws) => (
            <div key={ws.id} className="p-4 flex items-center justify-between">
              <div>
                <div className="font-bold">{ws.name} ({ws.code}) • {ws.branchName || "Tenant-wide"} {ws.isDefault ? "• Default" : ""}</div>
                <div className="text-[11px] text-muted-foreground">
                  Working days: {ws.days.filter((d) => d.isWorkingDay).map((d) => d.dayOfWeek.slice(0, 3)).join(", ") || "None"}
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await attendanceExtendedApi.deleteSchedule(ws.id);
                  showToast("Schedule deleted", "warning");
                  qc.invalidateQueries({ queryKey: ["attendance", "schedules"] });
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
