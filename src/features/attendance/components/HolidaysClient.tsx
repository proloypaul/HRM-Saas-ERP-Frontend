"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CalendarHeart, Plus, Trash2 } from "lucide-react";
import { useHolidayCalendars, useHolidays } from "../hooks/useAttendance";
import { useBranches, useDepartments } from "@/features/organization/hooks/useOrganization";
import { attendanceExtendedApi } from "../api/attendanceApi";
import { Holiday, HolidayCalendar } from "../types/attendance.types";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import { useToast } from "@/components/ui/toast";

export function HolidaysClient() {
  const { data: calendars = [] } = useHolidayCalendars();
  const [selectedCalendarId, setSelectedCalendarId] = useState("");
  const activeCalId = selectedCalendarId || calendars[0]?.id || "";
  const { data: holidays = [] } = useHolidays(activeCalId);
  const { data: branches = [] } = useBranches();
  const { data: departments = [] } = useDepartments();
  const qc = useQueryClient();
  const { showToast } = useToast();

  const calForm = useForm<Partial<HolidayCalendar>>({ defaultValues: { code: "", name: "", isDefault: false } });
  const holForm = useForm<Partial<Holiday>>({ defaultValues: { holidayType: "PUBLIC", isRecurring: false } });
  const assignForm = useForm<{ branchId?: string; departmentId?: string }>();

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 text-xs">
      <div className="border-b pb-5">
        <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Attendance</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <CalendarHeart className="w-6 h-6 text-primary" />
          <span>Holiday Calendars & Holidays</span>
        </h1>
      </div>

      {/* Create Calendar */}
      <form
        onSubmit={calForm.handleSubmit(async (v) => {
          const created = await attendanceExtendedApi.createHolidayCalendar(v);
          showToast("Holiday calendar created", "success");
          calForm.reset();
          setSelectedCalendarId(created.id);
          qc.invalidateQueries({ queryKey: ["attendance", "holiday-calendars"] });
        })}
        className="bg-card border rounded-2xl p-5 space-y-3 shadow-sm"
      >
        <h2 className="font-bold text-sm">Create Holiday Calendar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. HCAL-BD)" {...calForm.register("code", { required: true })} className="w-full p-2 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="HCAL" onGenerate={(c) => calForm.setValue("code", c, { shouldDirty: true })} />
          </div>
          <input required placeholder="Calendar Name *" {...calForm.register("name", { required: true })} className="p-2 rounded-xl border bg-background" />
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" {...calForm.register("isDefault")} />
            <span>Default Calendar</span>
          </label>
        </div>
        <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>Create Calendar</span>
        </button>
      </form>

      {/* Select Calendar & Add Holiday / Assign */}
      {calendars.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-bold">Active Calendar:</span>
            <select value={activeCalId} onChange={(e) => setSelectedCalendarId(e.target.value)} className="p-2 rounded-xl border bg-background">
              {calendars.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <form
              onSubmit={holForm.handleSubmit(async (v) => {
                await attendanceExtendedApi.createHoliday({ ...v, holidayCalendarId: activeCalId });
                showToast("Holiday added", "success");
                holForm.reset({ holidayType: "PUBLIC", isRecurring: false });
                qc.invalidateQueries({ queryKey: ["attendance", "holidays", activeCalId] });
              })}
              className="bg-card border rounded-2xl p-5 space-y-3"
            >
              <h3 className="font-bold text-sm">Add Holiday</h3>
              <input required placeholder="Holiday Name *" {...holForm.register("name", { required: true })} className="w-full p-2 rounded-xl border bg-background" />
              <div className="grid grid-cols-2 gap-2">
                <input required type="date" {...holForm.register("holidayDate", { required: true })} className="p-2 rounded-xl border bg-background" />
                <select {...holForm.register("holidayType")} className="p-2 rounded-xl border bg-background">
                  <option value="PUBLIC">Public</option>
                  <option value="COMPANY">Company</option>
                  <option value="OPTIONAL">Optional</option>
                </select>
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" {...holForm.register("isRecurring")} />
                <span>Recurring Yearly</span>
              </label>
              <button type="submit" className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">Add Holiday</button>
            </form>

            <form
              onSubmit={assignForm.handleSubmit(async (v) => {
                await attendanceExtendedApi.assignHolidayCalendar({
                  holidayCalendarId: activeCalId,
                  branchId: v.branchId || undefined,
                  departmentId: v.departmentId || undefined,
                });
                showToast("Calendar assigned", "success");
                assignForm.reset();
              })}
              className="bg-card border rounded-2xl p-5 space-y-3"
            >
              <h3 className="font-bold text-sm">Assign Calendar to Branch / Department</h3>
              <select {...assignForm.register("branchId")} className="w-full p-2 rounded-xl border bg-background">
                <option value="">All Branches</option>
                {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
              <select {...assignForm.register("departmentId")} className="w-full p-2 rounded-xl border bg-background">
                <option value="">All Departments</option>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              <button type="submit" className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">Assign Calendar</button>
            </form>
          </div>

          <div className="border rounded-2xl bg-card divide-y">
            {holidays.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">No holidays in this calendar.</div>
            ) : (
              holidays.map((h) => (
                <div key={h.id} className="p-3.5 flex items-center justify-between">
                  <div>
                    <div className="font-bold">{h.name}</div>
                    <div className="text-muted-foreground font-mono">{h.holidayDate} • {h.holidayType} {h.isRecurring ? "• Recurring" : ""}</div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await attendanceExtendedApi.deleteHoliday(h.id);
                      showToast("Holiday deleted", "warning");
                      qc.invalidateQueries({ queryKey: ["attendance", "holidays", activeCalId] });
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
      )}
    </div>
  );
}
