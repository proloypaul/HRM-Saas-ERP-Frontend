"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BarChart3 } from "lucide-react";
import { useMonthlyReport } from "../hooks/useAttendance";

export function MonthlyAttendanceClient() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);

  const { data: rows = [], isLoading } = useMonthlyReport(year, month);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Attendance</span>
          </Link>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            <span>Monthly Attendance Report</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="w-24 p-2 rounded-xl border bg-background" />
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="p-2 rounded-xl border bg-background">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>Month {m}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="border rounded-2xl bg-card overflow-x-auto text-xs">
        <table className="w-full text-left">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="p-3 font-bold">Employee</th>
              <th className="p-3 font-bold">Department</th>
              <th className="p-3 font-bold">Present</th>
              <th className="p-3 font-bold">Late</th>
              <th className="p-3 font-bold">Absent</th>
              <th className="p-3 font-bold">Worked (m)</th>
              <th className="p-3 font-bold">OT (m)</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr><td colSpan={7} className="p-6 text-center text-muted-foreground">Loading...</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">No report data for {year}-{month}.</td></tr>
            ) : (
              rows.map((r) => (
                <tr key={r.employeeId} className="hover:bg-muted/20">
                  <td className="p-3">
                    <div className="font-bold">{r.employeeName}</div>
                    <div className="text-[11px] text-muted-foreground font-mono">{r.employeeCode}</div>
                  </td>
                  <td className="p-3">{r.departmentName || "—"}</td>
                  <td className="p-3 font-bold text-emerald-600">{r.presentDays}</td>
                  <td className="p-3 font-bold text-amber-600">{r.lateDays}</td>
                  <td className="p-3 font-bold text-rose-600">{r.absentDays}</td>
                  <td className="p-3">{r.totalWorkedMinutes}</td>
                  <td className="p-3">{r.totalOvertimeMinutes}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
