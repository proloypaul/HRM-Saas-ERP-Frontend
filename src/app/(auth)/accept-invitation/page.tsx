import type { Metadata } from "next";
import { AcceptInvitationClient } from "@/features/auth/components/AcceptInvitationClient";

export const metadata: Metadata = {
  title: "Accept Invitation | HRM SaaS",
  description: "Set your password and activate your HRM workspace account.",
};

export default function AcceptInvitationPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  return <AcceptInvitationClient token={searchParams.token ?? ""} />;
}
