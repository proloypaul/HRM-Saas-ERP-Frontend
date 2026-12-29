"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Plus, Trash2, UserCheck } from "lucide-react";
import { useEmployeeShiftAssignments, useShifts, useWorkSchedules } from "../hooks/useAttendance";
import { useEmployees } from "@/features/employee/hooks/useEmployees";
import { attendanceExtendedApi } from "../api/attendanceApi";
import { ShiftAssignmentType } from "../types/attendance.types";
import { useToast } from "@/components/ui/toast";

interface AssignmentFormValues {
  employeeId: string;
  shiftId: string;
  workScheduleId?: string;
  effectiveFrom: string;
  effectiveTo?: string;
  assignmentType: ShiftAssignmentType;
}

export function ShiftAssignmentsClient() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const { data: empPage } = useEmployees({ page: 0, size: 100 });
  const { data: shiftsPage } = useShifts();
  const { data: schedules = [] } = useWorkSchedules();
  const { data: assignments = [], isLoading } = useEmployeeShiftAssignments(selectedEmployeeId);
  const qc = useQueryClient();
  const { showToast } = useToast();

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<AssignmentFormValues>({
    defaultValues: {
      employeeId: "",
      shiftId: "",
      workScheduleId: "",
      effectiveFrom: new Date().toISOString().slice(0, 10),
      effectiveTo: "",
      assignmentType: "PERMANENT",
    },
  });

  const employees = empPage?.content ?? [];
  const shifts = shiftsPage?.content ?? [];

  const onSubmit = async (values: AssignmentFormValues) => {
    await attendanceExtendedApi.assignShift({
      ...values,
      workScheduleId: values.workScheduleId || undefined,
      effectiveTo: values.effectiveTo || undefined,
    });
    showToast("Shift assigned to employee", "success");
    setSelectedEmployeeId(values.employeeId);
    reset({
      employeeId: values.employeeId,
      shiftId: "",
      workScheduleId: "",
      effectiveFrom: new Date().toISOString().slice(0, 10),
      effectiveTo: "",
      assignmentType: "PERMANENT",
    });
    qc.invalidateQueries({ queryKey: ["attendance", "assignments", values.employeeId] });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Attendance</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-primary" />
          <span>Shift Assignments</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Assign Shift & Schedule</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            required
            {...register("employeeId", {
              required: true,
              onChange: (e) => setSelectedEmployeeId(e.target.value),
            })}
            className="p-2.5 rounded-xl border bg-background"
          >
            <option value="">Select Employee *</option>
            {employees.map((e) => <option key={e.id} value={e.id}>{e.fullName} ({e.employeeCode})</option>)}
          </select>
          <select required {...register("shiftId", { required: true })} className="p-2.5 rounded-xl border bg-background">
            <option value="">Select Shift *</option>
            {shifts.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
          </select>
          <select {...register("workScheduleId")} className="p-2.5 rounded-xl border bg-background">
            <option value="">Work Schedule (Optional)</option>
            {schedules.map((ws) => <option key={ws.id} value={ws.id}>{ws.name}</option>)}
          </select>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Effective From *</label>
            <input required type="date" {...register("effectiveFrom", { required: true })} className="w-full p-2 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Effective To (Optional)</label>
            <input type="date" {...register("effectiveTo")} className="w-full p-2 rounded-xl border bg-background" />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Assignment Type</label>
            <select {...register("assignmentType")} className="w-full p-2 rounded-xl border bg-background">
              <option value="PERMANENT">Permanent</option>
              <option value="TEMPORARY">Temporary</option>
              <option value="ROTATIONAL">Rotational</option>
            </select>
          </div>
        </div>
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{isSubmitting ? "Assigning..." : "Assign Shift"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card divide-y text-xs">
        {!selectedEmployeeId ? (
          <div className="p-8 text-center text-muted-foreground">Select an employee above to view their shift assignments.</div>
        ) : isLoading ? (
          <div className="p-6 text-muted-foreground">Loading assignments...</div>
        ) : assignments.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No shift assignments for this employee.</div>
        ) : (
          assignments.map((a) => (
            <div key={a.id} className="p-4 flex items-center justify-between">
              <div>
                <div className="font-bold">{a.shiftName} {a.workScheduleName ? `• ${a.workScheduleName}` : ""} ({a.assignmentType})</div>
                <div className="text-[11px] text-muted-foreground font-mono">
                  {a.effectiveFrom} → {a.effectiveTo || "Ongoing"} • {a.isActive ? "Active" : "Inactive"}
                </div>
              </div>
              {a.isActive && (
                <button
                  type="button"
                  onClick={async () => {
                    await attendanceExtendedApi.deactivateAssignment(a.id);
                    showToast("Assignment deactivated", "warning");
                    qc.invalidateQueries({ queryKey: ["attendance", "assignments", selectedEmployeeId] });
                  }}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
