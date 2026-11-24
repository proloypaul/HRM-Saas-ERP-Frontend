import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  AuthResponse,
  TenantMembershipResponse,
  TokenType,
  UserResponse,
} from "../types/auth.types";

interface AuthState {
  user: UserResponse | null;
  activeTenant: TenantMembershipResponse | null;
  availableTenants: TenantMembershipResponse[];
  accessToken: string | null;
  tokenType: TokenType | null;
  isAuthenticated: boolean;

  // Stored Timestamps for audit & session tracking
  loginTime: string | null;
  registerTime: string | null;
  lastTenantSwitchTime: string | null;
  lastTokenRefreshTime: string | null;

  // Pure Synchronous Setters (No API Calls Inside Store)
  setAuth: (data: AuthResponse, actionType?: "login" | "register") => void;
  setAccessToken: (token: string) => void;
  setActiveTenant: (tenant: TenantMembershipResponse) => void;
  recordTenantSwitch: (tenant: TenantMembershipResponse, newAccessToken?: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      activeTenant: null,
      availableTenants: [],
      accessToken: null,
      tokenType: null,
      isAuthenticated: false,

      loginTime: null,
      registerTime: null,
      lastTenantSwitchTime: null,
      lastTokenRefreshTime: null,

      setAuth: (data: AuthResponse, actionType?: "login" | "register") => {
        const now = new Date().toISOString();
        set((state) => ({
          user: data.user,
          activeTenant: data.activeTenant || null,
          availableTenants: data.availableTenants || [],
          accessToken: data.accessToken,
          tokenType: data.tokenType,
          isAuthenticated: true,
          loginTime: actionType === "login" ? now : state.loginTime,
          registerTime: actionType === "register" ? now : state.registerTime,
          lastTokenRefreshTime: now,
        }));
      },

      setAccessToken: (token: string) => {
        set({
          accessToken: token,
          isAuthenticated: true,
          lastTokenRefreshTime: new Date().toISOString(),
        });
      },

      setActiveTenant: (tenant: TenantMembershipResponse) => {
        set({
          activeTenant: tenant,
          lastTenantSwitchTime: new Date().toISOString(),
        });
      },

      recordTenantSwitch: (tenant: TenantMembershipResponse, newAccessToken?: string) => {
        set((state) => ({
          activeTenant: tenant,
          accessToken: newAccessToken || state.accessToken,
          lastTenantSwitchTime: new Date().toISOString(),
          lastTokenRefreshTime: newAccessToken ? new Date().toISOString() : state.lastTokenRefreshTime,
        }));
      },

      clearAuth: () => {
        set({
          user: null,
          activeTenant: null,
          availableTenants: [],
          accessToken: null,
          tokenType: null,
          isAuthenticated: false,
          loginTime: null,
          registerTime: null,
          lastTenantSwitchTime: null,
          lastTokenRefreshTime: null,
        });
      },
    }),
    {
      name: "hrm_auth_storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        activeTenant: state.activeTenant,
        availableTenants: state.availableTenants,
        accessToken: state.accessToken,
        tokenType: state.tokenType,
        isAuthenticated: state.isAuthenticated,
        loginTime: state.loginTime,
        registerTime: state.registerTime,
        lastTenantSwitchTime: state.lastTenantSwitchTime,
        lastTokenRefreshTime: state.lastTokenRefreshTime,
      }),
    }
  )
);
