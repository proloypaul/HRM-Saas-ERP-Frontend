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
    organization: {
      profile: () => "/organization/profile",
      branches: () => "/organization/branches",
      branchById: (id: string) => `/organization/branches/${id}`,
      locations: () => "/organization/locations",
      locationById: (id: string) => `/organization/locations/${id}`,
      departments: () => "/organization/departments",
      departmentsTree: () => "/organization/departments/tree",
      departmentById: (id: string) => `/organization/departments/${id}`,
      designations: () => "/organization/designations",
      designationById: (id: string) => `/organization/designations/${id}`,
      positions: () => "/organization/positions",
      positionById: (id: string) => `/organization/positions/${id}`,
      reportingRelationships: () => "/organization/reporting-relationships",
      reportingRelationshipById: (id: string) => `/organization/reporting-relationships/${id}`,
      structure: () => "/organization/structure",
    },
  },
} as const;
