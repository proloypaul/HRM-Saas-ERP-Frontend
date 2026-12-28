import type { Metadata } from "next";
import { DailyAttendanceClient } from "@/features/attendance/components/DailyAttendanceClient";

export const metadata: Metadata = {
  title: "Daily Attendance | HRM SaaS",
};

export default function DailyAttendancePage() {
  return <DailyAttendanceClient />;
}
