import type { Metadata } from "next";
import { MonthlyAttendanceClient } from "@/features/attendance/components/MonthlyAttendanceClient";

export const metadata: Metadata = {
  title: "Attendance Reports | HRM SaaS",
};

export default function AttendanceReportsPage() {
  return <MonthlyAttendanceClient />;
}
