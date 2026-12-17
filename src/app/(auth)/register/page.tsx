import type { Metadata } from "next";
import { RegisterClient } from "@/features/auth/components/RegisterClient";

export const metadata: Metadata = {
  title: "Register Company | HRM SaaS",
  description: "Create your enterprise multi-tenant HRM ERP workspace.",
};

export default function RegisterPage() {
  return <RegisterClient />;
}
