import type { Metadata } from "next";
import { HolidaysClient } from "@/features/attendance/components/HolidaysClient";

export const metadata: Metadata = { title: "Holidays | HRM SaaS" };

export default function HolidaysPage() {
  return <HolidaysClient />;
}
