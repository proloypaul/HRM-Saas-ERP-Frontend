import type { Metadata } from "next";
import { ShiftsClient } from "@/features/attendance/components/ShiftsClient";

export const metadata: Metadata = {
  title: "Shifts | HRM SaaS",
};

export default function ShiftsPage() {
  return <ShiftsClient />;
}
