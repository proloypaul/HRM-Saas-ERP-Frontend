"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Clock, LogIn, LogOut, Calendar, FileCheck, Layers, BarChart3 } from "lucide-react";
import {
  useCheckInMutation,
  useCheckOutMutation,
  useMyTodayAttendance,
} from "../hooks/useAttendance";
import { useToast } from "@/components/ui/toast";

export function AttendanceOverviewClient() {
  const { data: today, isLoading } = useMyTodayAttendance();
  const checkIn = useCheckInMutation();
  const checkOut = useCheckOutMutation();
  const { showToast } = useToast();
  const idempotencyKeyRef = useRef<string | null>(null);

  const hasOpenSession = today?.sessions?.some((s) => s.sessionStatus === "OPEN") ?? false;

  const handleCheckIn = async () => {
    if (checkIn.isPending) return;

    const key = idempotencyKeyRef.current ?? crypto.randomUUID();
    idempotencyKeyRef.current = key;

    try {
      await checkIn.mutateAsync({ idempotencyKey: key });
      idempotencyKeyRef.current = null;
      showToast("Checked in successfully", "success");
    } catch {
      showToast("Check-in failed. Please try again.", "error");
    }
  };

  const handleCheckOut = async () => {
    await checkOut.mutateAsync({});
    showToast("Checked out successfully", "success");
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary" />
            <span>Attendance & Time Tracking</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Record daily punches, monitor sessions, and manage shifts & adjustments.
          </p>
        </div>

        <div className="flex gap-2">
          {!hasOpenSession ? (
            <button
              type="button"
              onClick={handleCheckIn}
              disabled={checkIn.isPending}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" />
              <span>{checkIn.isPending ? "Checking in..." : "Check In"}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCheckOut}
              disabled={checkOut.isPending}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50"
            >
              <LogOut className="w-4 h-4" />
              <span>{checkOut.isPending ? "Checking out..." : "Check Out"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Today's Status Card */}
      <div className="bg-card border rounded-2xl p-6 shadow-sm text-xs space-y-4">
        <h2 className="font-bold text-sm">Today&apos;s Attendance</h2>
        {isLoading ? (
          <div className="h-16 bg-muted rounded-xl animate-pulse" />
        ) : !today ? (
          <p className="text-muted-foreground">You haven&apos;t checked in yet today.</p>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div><span className="text-muted-foreground block">Status</span><span className="font-bold">{today.status}</span></div>
              <div><span className="text-muted-foreground block">Worked</span><span className="font-bold">{today.workedMinutes} mins</span></div>
              <div><span className="text-muted-foreground block">Late</span><span className="font-bold">{today.lateMinutes} mins</span></div>
              <div><span className="text-muted-foreground block">Overtime</span><span className="font-bold">{today.overtimeMinutes} mins</span></div>
            </div>
            {today.sessions.length > 0 && (
              <div className="border-t pt-3 space-y-2">
                <div className="font-semibold text-muted-foreground">Sessions ({today.sessions.length})</div>
                {today.sessions.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
                    <span className="font-mono">
                      {new Date(s.checkInTime).toLocaleTimeString()} → {s.checkOutTime ? new Date(s.checkOutTime).toLocaleTimeString() : "OPEN"}
                    </span>
                    <span className="font-semibold">{s.workedMinutes} mins • {s.sessionStatus}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <Link href="/dashboard/attendance/my-attendance" className="bg-card border rounded-2xl p-5 hover:border-primary/50 transition space-y-1.5">
          <Calendar className="w-5 h-5 text-primary" />
          <div className="font-bold text-sm">My Attendance</div>
          <p className="text-muted-foreground">View personal attendance history</p>
        </Link>
        <Link href="/dashboard/attendance/daily" className="bg-card border rounded-2xl p-5 hover:border-primary/50 transition space-y-1.5">
          <Clock className="w-5 h-5 text-primary" />
          <div className="font-bold text-sm">Daily Logs</div>
          <p className="text-muted-foreground">Team daily summary & records</p>
        </Link>
        <Link href="/dashboard/attendance/shifts" className="bg-card border rounded-2xl p-5 hover:border-primary/50 transition space-y-1.5">
          <Layers className="w-5 h-5 text-primary" />
          <div className="font-bold text-sm">Shifts</div>
          <p className="text-muted-foreground">Configure shifts & grace periods</p>
        </Link>
        <Link href="/dashboard/attendance/adjustments" className="bg-card border rounded-2xl p-5 hover:border-primary/50 transition space-y-1.5">
          <FileCheck className="w-5 h-5 text-primary" />
          <div className="font-bold text-sm">Adjustments</div>
          <p className="text-muted-foreground">Request & approve corrections</p>
        </Link>
        <Link href="/dashboard/attendance/monthly" className="bg-card border rounded-2xl p-5 hover:border-primary/50 transition space-y-1.5">
          <BarChart3 className="w-5 h-5 text-primary" />
          <div className="font-bold text-sm">Monthly Report</div>
          <p className="text-muted-foreground">Monthly summary & CSV export</p>
        </Link>
      </div>
    </div>
  );
}
