export type MembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";
export type TokenType = "ACCOUNT_SCOPED" | "TENANT_SCOPED";

export interface UserResponse {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phone?: string;
  isEmailVerified: boolean;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
}

export interface TenantMembershipResponse {
  membershipId: string;
  tenantId: string;
  tenantName: string;
  tenantSlug: string;
  isOwner: boolean;
  roles: string[];
  status: MembershipStatus;
  joinedAt: string;
}

export interface AuthResponse {
  accessToken?: string | null;
  tokenType: TokenType;
  expiresIn: number;
  user: UserResponse;
  activeTenant?: TenantMembershipResponse | null;
  availableTenants: TenantMembershipResponse[];
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  companyName?: string;
  companySlug?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  tenantId?: string;
}

export interface SwitchTenantRequest {
  tenantId: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  token: string;
}

export interface InvitationDetailsResponse {
  email: string;
  fullName: string;
  requiresPasswordSetup: boolean;
}

export interface AcceptInvitationRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}
