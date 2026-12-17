import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import {
  AuthResponse,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  SwitchTenantRequest,
  TenantMembershipResponse,
  UserResponse,
  VerifyEmailRequest,
  InvitationDetailsResponse,
  AcceptInvitationRequest,
} from "../types/auth.types";

export const authApi = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      endpoints.v1.auth.register(),
      data
    );
    return res.data.data;
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      endpoints.v1.auth.login(),
      data
    );
    return res.data.data;
  },

  refresh: async (): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      endpoints.v1.auth.refresh()
    );
    return res.data.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post<ApiResponse<void>>(endpoints.v1.auth.logout());
  },

  switchTenant: async (data: SwitchTenantRequest): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      endpoints.v1.auth.switchTenant(),
      data
    );
    return res.data.data;
  },

  getCurrentUser: async (): Promise<UserResponse> => {
    const res = await apiClient.get<ApiResponse<UserResponse>>(
      endpoints.v1.auth.me()
    );
    return res.data.data;
  },

  getUserTenants: async (): Promise<TenantMembershipResponse[]> => {
    const res = await apiClient.get<ApiResponse<TenantMembershipResponse[]>>(
      endpoints.v1.auth.tenants()
    );
    return res.data.data;
  },

  forgotPassword: async (data: ForgotPasswordRequest): Promise<void> => {
    await apiClient.post<ApiResponse<void>>(
      endpoints.v1.auth.forgotPassword(),
      data
    );
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<void> => {
    await apiClient.post<ApiResponse<void>>(
      endpoints.v1.auth.resetPassword(),
      data
    );
  },

  verifyEmail: async (data: VerifyEmailRequest): Promise<ApiResponse<void>> => {
    const res = await apiClient.post<ApiResponse<void>>(
      endpoints.v1.auth.verifyEmail(),
      data
    );
    return res?.data;
  },

  getInvitationDetails: async (token: string): Promise<InvitationDetailsResponse> => {
    const res = await apiClient.get<ApiResponse<InvitationDetailsResponse>>(
      endpoints.v1.auth.invitationDetails(token)
    );
    return res.data.data;
  },

  acceptInvitation: async (data: AcceptInvitationRequest): Promise<AuthResponse> => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      endpoints.v1.auth.acceptInvitation(),
      data
    );
    return res.data.data;
  },
};
