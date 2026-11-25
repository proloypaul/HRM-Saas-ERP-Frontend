import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/layout/providers";

export const metadata: Metadata = {
  title: "HRM SaaS ERP - Enterprise Platform",
  description: "Cloud-native multi-tenant Human Resource Management ERP system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <Providers>
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
            {/* Header / Navbar */}
            <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="container flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-6">
                  <a href="/" className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                      HR
                    </div>
                    <span className="font-bold text-lg tracking-tight">
                      HRM SaaS ERP
                    </span>
                  </a>
                  <nav className="hidden sm:flex items-center gap-4 text-sm font-medium">
                    <a
                      href="/dashboard"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Workspace Dashboard
                    </a>
                    <a
                      href="/platform-admin"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Platform Console
                    </a>
                  </nav>
                </div>
                <nav className="flex items-center gap-4 text-sm font-medium">
                  <a
                    href="/login"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Sign in
                  </a>
                  <a
                    href="http://localhost:9080/swagger-ui.html"
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
                  >
                    OpenAPI Docs
                  </a>
                  <a
                    href="http://localhost:9080/actuator/health"
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
                  >
                    Actuator Health
                  </a>
                </nav>
              </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 container py-8 px-4">{children}</main>

            {/* Footer */}
            <footer className="border-t py-4 text-center text-xs text-muted-foreground bg-background">
              HRM SaaS ERP • Phase 01: Project Foundation & Architecture
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
