import type { Metadata } from "next";
import { LoginClient } from "@/features/auth/components/LoginClient";

export const metadata: Metadata = {
  title: "Sign In | HRM SaaS",
  description: "Sign in to your HRM SaaS workspace.",
};

export default function LoginPage() {
  return <LoginClient />;
}
