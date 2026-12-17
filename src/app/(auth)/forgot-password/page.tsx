import type { Metadata } from "next";
import { ForgotPasswordClient } from "@/features/auth/components/ForgotPasswordClient";

export const metadata: Metadata = {
  title: "Forgot Password | HRM SaaS",
  description: "Request password reset instructions for your HRM SaaS account.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
