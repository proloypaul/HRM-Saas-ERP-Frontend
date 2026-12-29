import type { Metadata } from "next";
import { AttendancePoliciesClient } from "@/features/attendance/components/AttendancePoliciesClient";

export const metadata: Metadata = { title: "Attendance Policies | HRM SaaS" };

export default function AttendancePoliciesPage() {
  return <AttendancePoliciesClient />;
}
