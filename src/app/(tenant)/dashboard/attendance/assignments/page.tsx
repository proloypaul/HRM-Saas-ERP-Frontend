import type { Metadata } from "next";
import { ShiftAssignmentsClient } from "@/features/attendance/components/ShiftAssignmentsClient";

export const metadata: Metadata = { title: "Shift Assignments | HRM SaaS" };

export default function ShiftAssignmentsPage() {
  return <ShiftAssignmentsClient />;
}
