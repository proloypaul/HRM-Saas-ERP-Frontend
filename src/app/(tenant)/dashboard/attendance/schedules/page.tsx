import type { Metadata } from "next";
import { WorkSchedulesClient } from "@/features/attendance/components/WorkSchedulesClient";

export const metadata: Metadata = { title: "Work Schedules | HRM SaaS" };

export default function WorkSchedulesPage() {
  return <WorkSchedulesClient />;
}
