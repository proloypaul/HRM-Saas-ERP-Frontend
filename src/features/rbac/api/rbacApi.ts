import { apiClient } from "@/lib/api/client";
import {
  AssignMemberRolesRequest,
  CloneRoleRequest,
  CreateRoleRequest,
  MemberRoleAssignment,
  ModulePermissions,
  Permission,
  Role,
  UpdateRoleRequest,
} from "../types/rbac.types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const rbacApi = {
  // Permission catalog
  getAllPermissions: async (): Promise<Permission[]> => {
    const res = await apiClient.get<ApiResponse<Permission[]>>("/permissions");
    return res.data.data;
  },

  getGroupedPermissions: async (): Promise<ModulePermissions[]> => {
    const res = await apiClient.get<ApiResponse<ModulePermissions[]>>("/permissions/grouped");
    return res.data.data;
  },

  // Role management
  getRoles: async (): Promise<Role[]> => {
    const res = await apiClient.get<ApiResponse<Role[]>>("/roles");
    return res.data.data;
  },

  getRoleById: async (id: string): Promise<Role> => {
    const res = await apiClient.get<ApiResponse<Role>>(`/roles/${id}`);
    return res.data.data;
  },

  createRole: async (data: CreateRoleRequest): Promise<Role> => {
    const res = await apiClient.post<ApiResponse<Role>>("/roles", data);
    return res.data.data;
  },

  updateRole: async (id: string, data: UpdateRoleRequest): Promise<Role> => {
    const res = await apiClient.put<ApiResponse<Role>>(`/roles/${id}`, data);
    return res.data.data;
  },

  deleteRole: async (id: string): Promise<void> => {
    await apiClient.delete<ApiResponse<void>>(`/roles/${id}`);
  },

  cloneRole: async (id: string, data: CloneRoleRequest): Promise<Role> => {
    const res = await apiClient.post<ApiResponse<Role>>(`/roles/${id}/clone`, data);
    return res.data.data;
  },

  // Member role assignments
  getMemberRoles: async (membershipId: string): Promise<MemberRoleAssignment> => {
    const res = await apiClient.get<ApiResponse<MemberRoleAssignment>>(`/memberships/${membershipId}/roles`);
    return res.data.data;
  },

  assignMemberRoles: async (
    membershipId: string,
    data: AssignMemberRolesRequest
  ): Promise<MemberRoleAssignment> => {
    const res = await apiClient.post<ApiResponse<MemberRoleAssignment>>(
      `/memberships/${membershipId}/roles`,
      data
    );
    return res.data.data;
  },

  // Current user's effective permissions
  getMyPermissions: async (): Promise<string[]> => {
    const res = await apiClient.get<ApiResponse<string[]>>("/auth/me/permissions");
    return res.data.data;
  },
};
