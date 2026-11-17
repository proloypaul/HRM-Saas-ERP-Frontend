import { SystemDashboard } from "@/features/system/components/system-dashboard";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">
          HRM SaaS ERP Platform
        </h1>
        <p className="text-muted-foreground text-sm">
          Phase 01: Project Foundation & Architecture. Verifying Next.js App Router,
          Spring Boot 3 backend, PostgreSQL persistence, and API contracts.
        </p>
      </div>

      <SystemDashboard />
    </div>
  );
}
