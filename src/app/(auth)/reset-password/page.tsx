import type { Metadata } from "next";
import { ResetPasswordClient } from "@/features/auth/components/ResetPasswordClient";

export const metadata: Metadata = {
  title: "Reset Password | HRM SaaS",
  description: "Set a new password for your HRM SaaS account.",
};

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  return <ResetPasswordClient token={searchParams.token ?? ""} />;
}
