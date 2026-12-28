"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { useMyAttendance } from "../hooks/useAttendance";

export function MyAttendanceClient() {
  const now = new Date();
  const [dateFrom, setDateFrom] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10)
  );
  const [dateTo, setDateTo] = useState(now.toISOString().slice(0, 10));

  const { data: records = [], isLoading } = useMyAttendance(dateFrom, dateTo);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div className="border-b pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard/attendance" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Attendance</span>
          </Link>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            <span>My Attendance History</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="p-2 rounded-xl border bg-background" />
          <span>to</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="p-2 rounded-xl border bg-background" />
        </div>
      </div>

      <div className="border rounded-2xl bg-card overflow-x-auto text-xs">
        <table className="w-full text-left">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="p-3 font-bold">Date</th>
              <th className="p-3 font-bold">Status</th>
              <th className="p-3 font-bold">Check In</th>
              <th className="p-3 font-bold">Check Out</th>
              <th className="p-3 font-bold">Worked</th>
              <th className="p-3 font-bold">Late</th>
              <th className="p-3 font-bold">Overtime</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr><td colSpan={7} className="p-6 text-center text-muted-foreground">Loading...</td></tr>
            ) : records.length === 0 ? (
              <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">No attendance records found.</td></tr>
            ) : (
              records.map((r) => (
                <tr key={r.id} className="hover:bg-muted/20">
                  <td className="p-3 font-mono font-semibold">{r.attendanceDate}</td>
                  <td className="p-3 font-bold">{r.status}</td>
                  <td className="p-3 font-mono">{r.checkInTime ? new Date(r.checkInTime).toLocaleTimeString() : "—"}</td>
                  <td className="p-3 font-mono">{r.checkOutTime ? new Date(r.checkOutTime).toLocaleTimeString() : "—"}</td>
                  <td className="p-3">{r.workedMinutes}m</td>
                  <td className="p-3">{r.lateMinutes}m</td>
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
