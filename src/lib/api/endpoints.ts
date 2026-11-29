/**
 * Centralized API endpoints contract registry for frontend requests.
 * Mirrors the backend ApiRoutes versioning strategy.
 */
export const API_VERSIONS = {
  V1: "v1",
  V2: "v2",
} as const;

export const endpoints = {
  v1: {
    system: {
      status: () => "/system/status",
      echo: () => "/system/echo",
    },
    auth: {
      register: () => "/auth/register",
      login: () => "/auth/login",
      logout: () => "/auth/logout",
      refresh: () => "/auth/refresh",
      forgotPassword: () => "/auth/forgot-password",
      resetPassword: () => "/auth/reset-password",
      verifyEmail: () => "/auth/verify-email",
      me: () => "/auth/me",
      tenants: () => "/auth/tenants",
      switchTenant: () => "/auth/switch-tenant",
    },
    platform: {
      tenants: {
        list: (page = 0, size = 20) => `/platform/tenants?page=${page}&size=${size}`,
        create: () => "/platform/tenants",
        byId: (id: string) => `/platform/tenants/${id}`,
        bySlug: (slug: string) => `/platform/tenants/slug/${slug}`,
        update: (id: string) => `/platform/tenants/${id}`,
        suspend: (id: string) => `/platform/tenants/${id}/suspend`,
        activate: (id: string) => `/platform/tenants/${id}/activate`,
        delete: (id: string) => `/platform/tenants/${id}`,
        domains: {
          list: (tenantId: string) => `/platform/tenants/${tenantId}/domains`,
          register: (tenantId: string) => `/platform/tenants/${tenantId}/domains`,
          verify: (tenantId: string, domainId: string) =>
            `/platform/tenants/${tenantId}/domains/${domainId}/verify`,
          delete: (tenantId: string, domainId: string) =>
            `/platform/tenants/${tenantId}/domains/${domainId}`,
        },
      },
      plans: {
        list: () => "/plans",
        byId: (id: string) => `/plans/${id}`,
        create: () => "/plans",
        update: (id: string) => `/plans/${id}`,
        deactivate: (id: string) => `/plans/${id}`,
      },
      subscriptions: {
        assign: (tenantId: string) => `/platform/subscriptions/${tenantId}/assign`,
        activate: (tenantId: string) => `/platform/subscriptions/${tenantId}/activate`,
        suspend: (tenantId: string, reason?: string) =>
          `/platform/subscriptions/${tenantId}/suspend${reason ? `?reason=${encodeURIComponent(reason)}` : ""}`,
        history: (tenantId: string) => `/platform/subscriptions/${tenantId}/history`,
      },
    },
    subscription: {
      publicPlans: () => "/plans/public",
      planByCode: (code: string) => `/plans/code/${code}`,
      mySubscription: () => "/subscription",
      changePlan: () => "/subscription/change-plan",
      cancel: () => "/subscription/cancel",
      invoices: () => "/subscription/invoices",
      usages: () => "/subscription/usages",
      entitlements: () => "/subscription/entitlements",
    },
  },
} as const;
