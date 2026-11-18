import { apiClient } from "@/lib/api/client";
import { ApiResponse } from "@/lib/api/types";
import {
  CreateTenantPayload,
  PageResponse,
  RegisterDomainPayload,
  Tenant,
  TenantDomain,
  UpdateTenantPayload,
} from "../types";

export const tenantApi = {
  getTenants: async (page = 0, size = 20) => {
    const res = await apiClient.get<ApiResponse<PageResponse<Tenant>>>(
      `/platform/tenants?page=${page}&size=${size}`
    );
    return res.data.data;
  },

  getTenantById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<Tenant>>(`/platform/tenants/${id}`);
    return res.data.data;
  },

  getTenantBySlug: async (slug: string) => {
    const res = await apiClient.get<ApiResponse<Tenant>>(`/platform/tenants/slug/${slug}`);
    return res.data.data;
  },

  createTenant: async (payload: CreateTenantPayload) => {
    const res = await apiClient.post<ApiResponse<Tenant>>("/platform/tenants", payload);
    return res.data.data;
  },

  updateTenant: async (id: string, payload: UpdateTenantPayload) => {
    const res = await apiClient.put<ApiResponse<Tenant>>(`/platform/tenants/${id}`, payload);
    return res.data.data;
  },

  suspendTenant: async (id: string) => {
    const res = await apiClient.post<ApiResponse<Tenant>>(`/platform/tenants/${id}/suspend`);
    return res.data.data;
  },

  activateTenant: async (id: string) => {
    const res = await apiClient.post<ApiResponse<Tenant>>(`/platform/tenants/${id}/activate`);
    return res.data.data;
  },

  deleteTenant: async (id: string) => {
    const res = await apiClient.delete<ApiResponse<void>>(`/platform/tenants/${id}`);
    return res.data;
  },

  // Domain Management
  getDomains: async (tenantId: string) => {
    const res = await apiClient.get<ApiResponse<TenantDomain[]>>(
      `/platform/tenants/${tenantId}/domains`
    );
    return res.data.data;
  },

  registerDomain: async (tenantId: string, payload: RegisterDomainPayload) => {
    const res = await apiClient.post<ApiResponse<TenantDomain>>(
      `/platform/tenants/${tenantId}/domains`,
      payload
    );
    return res.data.data;
  },

  verifyDomain: async (tenantId: string, domainId: string) => {
    const res = await apiClient.post<ApiResponse<TenantDomain>>(
      `/platform/tenants/${tenantId}/domains/${domainId}/verify`
    );
    return res.data.data;
  },

  deleteDomain: async (tenantId: string, domainId: string) => {
    const res = await apiClient.delete<ApiResponse<void>>(
      `/platform/tenants/${tenantId}/domains/${domainId}`
    );
    return res.data;
  },
};
