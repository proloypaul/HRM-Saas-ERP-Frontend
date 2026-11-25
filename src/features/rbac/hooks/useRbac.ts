import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { rbacApi } from "../api/rbacApi";
import {
  AssignMemberRolesRequest,
  CloneRoleRequest,
  CreateRoleRequest,
  UpdateRoleRequest,
} from "../types/rbac.types";

export const RBAC_KEYS = {
  allPermissions: ["rbac", "permissions"] as const,
  groupedPermissions: ["rbac", "permissions", "grouped"] as const,
  roles: ["rbac", "roles"] as const,
  role: (id: string) => ["rbac", "roles", id] as const,
  memberRoles: (membershipId: string) => ["rbac", "memberships", membershipId, "roles"] as const,
  myPermissions: ["rbac", "me", "permissions"] as const,
};

export function usePermissionsCatalog() {
  return useQuery({
    queryKey: RBAC_KEYS.groupedPermissions,
    queryFn: () => rbacApi.getGroupedPermissions(),
    staleTime: 10 * 60 * 1000, // 10 minutes cache
  });
}

export function useRoles() {
  return useQuery({
    queryKey: RBAC_KEYS.roles,
    queryFn: () => rbacApi.getRoles(),
  });
}

export function useRole(id: string) {
  return useQuery({
    queryKey: RBAC_KEYS.role(id),
    queryFn: () => rbacApi.getRoleById(id),
    enabled: Boolean(id),
  });
}

export function useMyPermissions() {
  return useQuery({
    queryKey: RBAC_KEYS.myPermissions,
    queryFn: () => rbacApi.getMyPermissions(),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateRoleRequest) => rbacApi.createRole(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.roles });
    },
  });
}

export function useUpdateRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRoleRequest }) =>
      rbacApi.updateRole(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.roles });
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.role(variables.id) });
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.myPermissions });
    },
  });
}

export function useDeleteRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => rbacApi.deleteRole(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.roles });
    },
  });
}

export function useCloneRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CloneRoleRequest }) =>
      rbacApi.cloneRole(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.roles });
    },
  });
}

export function useAssignMemberRoles() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      membershipId,
      data,
    }: {
      membershipId: string;
      data: AssignMemberRolesRequest;
    }) => rbacApi.assignMemberRoles(membershipId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: RBAC_KEYS.memberRoles(variables.membershipId),
      });
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.myPermissions });
      queryClient.invalidateQueries({ queryKey: RBAC_KEYS.roles });
    },
  });
}

export function useMemberRoles(membershipId: string) {
  return useQuery({
    queryKey: RBAC_KEYS.memberRoles(membershipId),
    queryFn: () => rbacApi.getMemberRoles(membershipId),
    enabled: Boolean(membershipId),
  });
}
