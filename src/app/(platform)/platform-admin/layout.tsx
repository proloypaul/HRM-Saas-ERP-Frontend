import React from "react";
import Link from "next/link";

export default function PlatformAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      {/* Platform Navigation Bar */}
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-6">
          <Link
            href="/platform-admin"
            className="font-bold text-lg text-primary tracking-tight"
          >
            Platform Console
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/platform-admin/tenants"
              className="text-muted-foreground hover:text-foreground font-medium transition"
            >
              Company Workspaces
            </Link>
            <Link
              href="/platform-admin/plans"
              className="text-muted-foreground hover:text-foreground font-medium transition"
            >
              Plans Catalog
            </Link>
            <Link
              href="/platform-admin/subscriptions"
              className="text-muted-foreground hover:text-foreground font-medium transition"
            >
              Subscriptions Ledger
            </Link>
          </nav>
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
}
