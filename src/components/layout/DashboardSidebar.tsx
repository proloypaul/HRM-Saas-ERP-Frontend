"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { authApi } from "@/features/auth/api/authApi";
import { usePathname, useRouter } from "next/navigation";
import navConfig from "@/config/dashboardNav.json";
import { ENV_CONFIG } from "@/config/config";

interface NavBadge {
  text: string;
  variant: "primary" | "emerald" | "muted";
}

interface NavSubItem {
  id: string;
  label: string;
  href: string;
  exact?: boolean;
}

interface NavItem {
  id: string;
  label: string;
  href?: string;
  exact?: boolean;
  disabled?: boolean;
  badge?: NavBadge;
  children?: NavSubItem[];
}

interface NavSection {
  id: string;
  title: string | null;
  items: NavItem[];
}

const BADGE_CLASSES: Record<NavBadge["variant"], string> = {
  primary: "bg-primary/10 text-primary font-semibold",
  emerald: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold",
  muted: "bg-muted text-muted-foreground",
};

export function DashboardSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const { user, activeTenant, availableTenants, clearAuth } = useAuthStore();

  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      clearAuth();
      queryClient.clear();
      router.push("/login");
    },
  });
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-expand any collapsible group whose route is active, and close mobile drawer on navigation
  useEffect(() => {
    setSidebarOpen(false);
    const sections = navConfig.sections as NavSection[];
    sections.forEach((section) => {
      section.items.forEach((item) => {
        if (item.children && item.href && pathname.startsWith(item.href)) {
          setExpandedGroups((prev) => ({ ...prev, [item.id]: true }));
        }
      });
    });
  }, [pathname]);

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tenantName = mounted
    ? activeTenant?.tenantName || "HRM ERP Workspace"
    : "HRM ERP Workspace";
  const tenantDomain =
    mounted && activeTenant ? `${activeTenant.tenantSlug}.${ENV_CONFIG.DOMAIN_URL}` : "Multi-Tenant";

  const sections = navConfig.sections as NavSection[];

  return (
    <>
      {/* Mobile / Tablet Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-card border rounded-xl shadow-sm">
        <div className="min-w-0">
          <div className="font-bold text-sm text-foreground truncate">{tenantName}</div>
          <div className="text-[11px] text-muted-foreground font-mono truncate">
            {tenantDomain}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="p-2 rounded-lg border bg-background hover:bg-muted text-foreground transition"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation (Drawer on < lg, Sticky Sidebar on lg+) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 lg:w-64 shrink-0 bg-card border lg:rounded-xl p-5 space-y-6 lg:self-start shadow-sm overflow-y-auto transition-transform duration-200 ease-in-out lg:sticky lg:top-6 lg:translate-x-0 ${sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
          }`}
      >
        {/* Workspace Brand / Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Workspace
            </div>
            <div className="font-bold text-lg text-foreground mt-1 truncate">
              {tenantName}
            </div>
            <div className="text-xs text-muted-foreground font-mono truncate">
              {tenantDomain}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic JSON-Driven Navigation */}
        <nav className="space-y-2 text-sm font-medium">
          {sections.map((section) => (
            <div key={section.id} className="space-y-1">
              {section.title && (
                <div className="pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3">
                  {section.title}
                </div>
              )}

              {section.items.map((item) => {
                if (item.disabled || !item.href) {
                  return (
                    <span
                      key={item.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted/50 cursor-not-allowed opacity-60"
                    >
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${BADGE_CLASSES[item.badge.variant]}`}>
                          {item.badge.text}
                        </span>
                      )}
                    </span>
                  );
                }

                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

                // Collapsible group with sub-routes
                if (item.children && item.children.length > 0) {
                  const isExpanded = !!expandedGroups[item.id];
                  return (
                    <div key={item.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition ${isActive
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-foreground hover:bg-muted/60"
                          }`}
                      >
                        <span>{item.label}</span>
                        <span className="flex items-center gap-1.5">
                          {item.badge && (
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${BADGE_CLASSES[item.badge.variant]}`}>
                              {item.badge.text}
                            </span>
                          )}
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="pl-4 ml-2 border-l border-border space-y-1 text-xs">
                          {item.children.map((sub) => {
                            const isSubActive = sub.exact
                              ? pathname === sub.href
                              : pathname.startsWith(sub.href);
                            return (
                              <Link
                                key={sub.id}
                                href={sub.href}
                                className={`block px-2.5 py-1.5 rounded-md transition ${isSubActive
                                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                                  }`}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                // Standard link item
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg transition ${isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-muted/60"
                      }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${BADGE_CLASSES[item.badge.variant]}`}>
                        {item.badge.text}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Company Switcher / User Profile Footer */}
        <div className="pt-4 border-t space-y-3">
          {mounted && availableTenants.length > 1 && (
            <Link
              href="/select-company"
              className="w-full block text-center text-xs text-primary font-medium border border-primary/20 rounded-md py-1.5 hover:bg-primary/5 transition"
            >
              ⇄ Switch Company ({availableTenants.length})
            </Link>
          )}

          <div className="flex items-center justify-between text-xs">
            <div className="truncate">
              <div className="font-semibold text-foreground truncate flex items-center gap-1.5">
                <span>{mounted ? user?.fullName || user?.email || "Guest User" : "Loading..."}</span>
                {mounted && activeTenant?.isOwner && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-semibold px-1 rounded">
                    Owner
                  </span>
                )}
              </div>
              <div className="text-muted-foreground">
                {mounted && activeTenant?.roles && activeTenant.roles.length > 0
                  ? activeTenant.roles.join(", ")
                  : "Member"}
              </div>
            </div>
            <button
              type="button"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              className="text-rose-600 hover:underline shrink-0 font-medium ml-2 disabled:opacity-50"
            >
              {logoutMutation.isPending ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
