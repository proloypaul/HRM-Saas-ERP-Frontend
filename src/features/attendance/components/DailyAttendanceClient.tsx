"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { useAttendanceRecords, useDailySummary } from "../hooks/useAttendance";

export function DailyAttendanceClient() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [page, setPage] = useState(0);

  const { data: summary } = useDailySummary(date);
  const { data: pageData, isLoading } = useAttendanceRecords({
    dateFrom: date,
    dateTo: date,
    page,
    size: 20,
  });

  const records = pageData?.content ?? [];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Attendance</span>
          </Link>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary" />
            <span>Daily Attendance</span>
          </h1>
        </div>
        <input
          type="date"
          value={date}
          onChange={(e) => { setDate(e.target.value); setPage(0); }}
          className="p-2 rounded-xl border bg-background text-xs"
        />
      </div>

      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="bg-card border rounded-xl p-4"><span className="text-muted-foreground block">Present</span><span className="text-lg font-black text-emerald-600">{summary.presentCount}</span></div>
          <div className="bg-card border rounded-xl p-4"><span className="text-muted-foreground block">Late</span><span className="text-lg font-black text-amber-600">{summary.lateCount}</span></div>
          <div className="bg-card border rounded-xl p-4"><span className="text-muted-foreground block">Half Day</span><span className="text-lg font-black">{summary.halfDayCount}</span></div>
          <div className="bg-card border rounded-xl p-4"><span className="text-muted-foreground block">Absent</span><span className="text-lg font-black text-rose-600">{summary.absentCount}</span></div>
          <div className="bg-card border rounded-xl p-4"><span className="text-muted-foreground block">Missing Out</span><span className="text-lg font-black">{summary.missingCheckoutCount}</span></div>
        </div>
      )}

      <div className="border rounded-2xl bg-card overflow-x-auto text-xs">
        <table className="w-full text-left">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="p-3 font-bold">Employee</th>
              <th className="p-3 font-bold">Shift</th>
              <th className="p-3 font-bold">Status</th>
              <th className="p-3 font-bold">Check In</th>
              <th className="p-3 font-bold">Check Out</th>
              <th className="p-3 font-bold">Worked</th>
              <th className="p-3 font-bold">OT</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr><td colSpan={7} className="p-6 text-center text-muted-foreground">Loading...</td></tr>
            ) : records.length === 0 ? (
              <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">No records for {date}.</td></tr>
            ) : (
              records.map((r) => (
                <tr key={r.id} className="hover:bg-muted/20">
                  <td className="p-3">
                    <div className="font-bold">{r.employeeName}</div>
                    <div className="text-[11px] text-muted-foreground font-mono">{r.employeeCode}</div>
                  </td>
                  <td className="p-3">{r.shiftName || "—"}</td>
                  <td className="p-3 font-bold">{r.status}</td>
                  <td className="p-3 font-mono">{r.checkInTime ? new Date(r.checkInTime).toLocaleTimeString() : "—"}</td>
                  <td className="p-3 font-mono">{r.checkOutTime ? new Date(r.checkOutTime).toLocaleTimeString() : "—"}</td>
                  <td className="p-3">{r.workedMinutes}m</td>
                  <td className="p-3">{r.overtimeMinutes}m</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
