export type PermissionModule =
  | "EMPLOYEE"
  | "ATTENDANCE"
  | "LEAVE"
  | "PAYROLL"
  | "ROLE"
  | "SYSTEM";

export interface Permission {
  id: string;
  code: string;
  module: PermissionModule;
  displayName: string;
  description?: string;
  isAssignable: boolean;
}

export interface ModulePermissions {
  module: PermissionModule;
  moduleName: string;
  permissions: Permission[];
}

export interface Role {
  id: string;
  tenantId?: string;
  code: string;
  name: string;
  description?: string;
  isSystem: boolean;
  isActive: boolean;
  priority: number;
  permissions: string[];
  memberCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateRoleRequest {
  code: string;
  name: string;
  description?: string;
  priority?: number;
  permissions: string[];
}

export interface UpdateRoleRequest {
  name: string;
  description?: string;
  priority?: number;
  isActive?: boolean;
  permissions: string[];
}

export interface CloneRoleRequest {
  newCode: string;
  newName: string;
  newDescription?: string;
}

export interface MemberRoleAssignment {
  membershipId: string;
  userId: string;
  email: string;
  fullName: string;
  assignedRoles: Role[];
  effectivePermissions: string[];
}

export interface AssignMemberRolesRequest {
  roleIds: string[];
}
