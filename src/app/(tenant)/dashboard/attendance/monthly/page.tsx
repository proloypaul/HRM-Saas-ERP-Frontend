import type { Metadata } from "next";
import { MonthlyAttendanceClient } from "@/features/attendance/components/MonthlyAttendanceClient";

export const metadata: Metadata = {
  title: "Monthly Attendance | HRM SaaS",
};

export default function MonthlyAttendancePage() {
  return <MonthlyAttendanceClient />;
}
