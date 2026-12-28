import type { Metadata } from "next";
import { MyAttendanceClient } from "@/features/attendance/components/MyAttendanceClient";

export const metadata: Metadata = {
  title: "My Attendance | HRM SaaS",
};

export default function MyAttendancePage() {
  return <MyAttendanceClient />;
}
