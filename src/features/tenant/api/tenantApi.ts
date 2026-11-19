import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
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
      endpoints.v1.platform.tenants.list(page, size)
    );
    return res.data.data;
  },

  getTenantById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<Tenant>>(
      endpoints.v1.platform.tenants.byId(id)
    );
    return res.data.data;
  },

  getTenantBySlug: async (slug: string) => {
    const res = await apiClient.get<ApiResponse<Tenant>>(
      endpoints.v1.platform.tenants.bySlug(slug)
    );
    return res.data.data;
  },

  createTenant: async (payload: CreateTenantPayload) => {
    const res = await apiClient.post<ApiResponse<Tenant>>(
      endpoints.v1.platform.tenants.create(),
      payload
    );
    return res.data.data;
  },

  updateTenant: async (id: string, payload: UpdateTenantPayload) => {
    const res = await apiClient.put<ApiResponse<Tenant>>(
      endpoints.v1.platform.tenants.update(id),
      payload
    );
    return res.data.data;
  },

  suspendTenant: async (id: string) => {
    const res = await apiClient.post<ApiResponse<Tenant>>(
      endpoints.v1.platform.tenants.suspend(id)
    );
    return res.data.data;
  },

  activateTenant: async (id: string) => {
    const res = await apiClient.post<ApiResponse<Tenant>>(
      endpoints.v1.platform.tenants.activate(id)
    );
    return res.data.data;
  },

  deleteTenant: async (id: string) => {
    const res = await apiClient.delete<ApiResponse<void>>(
      endpoints.v1.platform.tenants.delete(id)
    );
    return res.data.data;
  },

  getTenantDomains: async (tenantId: string) => {
    const res = await apiClient.get<ApiResponse<TenantDomain[]>>(
      endpoints.v1.platform.tenants.domains.list(tenantId)
    );
    return res.data.data;
  },

  registerDomain: async (tenantId: string, payload: RegisterDomainPayload) => {
    const res = await apiClient.post<ApiResponse<TenantDomain>>(
      endpoints.v1.platform.tenants.domains.register(tenantId),
      payload
    );
    return res.data.data;
  },

  verifyDomain: async (tenantId: string, domainId: string) => {
    const res = await apiClient.post<ApiResponse<TenantDomain>>(
      endpoints.v1.platform.tenants.domains.verify(tenantId, domainId)
    );
    return res.data.data;
  },

  deleteDomain: async (tenantId: string, domainId: string) => {
    const res = await apiClient.delete<ApiResponse<void>>(
      endpoints.v1.platform.tenants.domains.delete(tenantId, domainId)
    );
    return res.data.data;
  },
};
