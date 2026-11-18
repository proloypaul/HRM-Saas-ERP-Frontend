"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { tenantApi } from "../api/tenantApi";
import { CreateTenantPayload, RegisterDomainPayload, UpdateTenantPayload } from "../types";

export const TENANTS_QUERY_KEY = ["platform", "tenants"];

export function useTenants(page = 0, size = 20) {
  return useQuery({
    queryKey: [...TENANTS_QUERY_KEY, { page, size }],
    queryFn: () => tenantApi.getTenants(page, size),
  });
}

export function useTenant(id: string) {
  return useQuery({
    queryKey: [...TENANTS_QUERY_KEY, id],
    queryFn: () => tenantApi.getTenantById(id),
    enabled: !!id,
  });
}

export function useCreateTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTenantPayload) => tenantApi.createTenant(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TENANTS_QUERY_KEY });
    },
  });
}

export function useUpdateTenant(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateTenantPayload) => tenantApi.updateTenant(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TENANTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...TENANTS_QUERY_KEY, id] });
    },
  });
}

export function useSuspendTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tenantApi.suspendTenant(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: TENANTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...TENANTS_QUERY_KEY, id] });
    },
  });
}

export function useActivateTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tenantApi.activateTenant(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: TENANTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...TENANTS_QUERY_KEY, id] });
    },
  });
}

export function useRegisterDomain(tenantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: RegisterDomainPayload) => tenantApi.registerDomain(tenantId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [...TENANTS_QUERY_KEY, tenantId] });
    },
  });
}

export function useVerifyDomain(tenantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (domainId: string) => tenantApi.verifyDomain(tenantId, domainId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [...TENANTS_QUERY_KEY, tenantId] });
    },
  });
}
