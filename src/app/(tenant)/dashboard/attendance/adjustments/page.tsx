import type { Metadata } from "next";
import { AdjustmentsClient } from "@/features/attendance/components/AdjustmentsClient";

export const metadata: Metadata = {
  title: "Attendance Adjustments | HRM SaaS",
};

export default function AdjustmentsPage() {
  return <AdjustmentsClient />;
}
