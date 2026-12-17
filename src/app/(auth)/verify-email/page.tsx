import type { Metadata } from "next";
import { VerifyEmailClient } from "@/features/auth/components/VerifyEmailClient";

export const metadata: Metadata = {
  title: "Verify Email | HRM SaaS",
  description: "Verify your work email address.",
};

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  return <VerifyEmailClient token={searchParams.token ?? ""} />;
}
