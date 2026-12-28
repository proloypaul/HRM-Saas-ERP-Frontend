import type { Metadata } from "next";
import { AttendanceOverviewClient } from "@/features/attendance/components/AttendanceOverviewClient";

export const metadata: Metadata = {
  title: "Attendance | HRM SaaS",
  description: "Check in/out and monitor daily attendance.",
};

export default function AttendancePage() {
  return <AttendanceOverviewClient />;
}
