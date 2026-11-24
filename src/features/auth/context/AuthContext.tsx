"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  TenantMembershipResponse,
  TokenType,
  UserResponse,
} from "../types/auth.types";
import { authApi } from "../api/authApi";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: UserResponse | null;
  activeTenant: TenantMembershipResponse | null;
  availableTenants: TenantMembershipResponse[];
  accessToken: string | null;
  tokenType: TokenType | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<AuthResponse>;
  register: (data: RegisterRequest) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  switchTenant: (tenantId: string) => Promise<AuthResponse>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const [user, setUser] = useState<UserResponse | null>(null);
  const [activeTenant, setActiveTenant] =
    useState<TenantMembershipResponse | null>(null);
  const [availableTenants, setAvailableTenants] = useState<
    TenantMembershipResponse[]
  >([]);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [tokenType, setTokenType] = useState<TokenType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const applyAuthResponse = (data: AuthResponse) => {
    setUser(data.user);
    setActiveTenant(data.activeTenant || null);
    setAvailableTenants(data.availableTenants || []);
    setAccessToken(data.accessToken);
    setTokenType(data.tokenType);

    if (typeof window !== "undefined") {
      sessionStorage.setItem("auth_token", data.accessToken);
    }
  };

  const clearAuthState = () => {
    setUser(null);
    setActiveTenant(null);
    setAvailableTenants([]);
    setAccessToken(null);
    setTokenType(null);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("auth_token");
    }
  };

  const refreshSession = async () => {
    try {
      const data = await authApi.refresh();
      applyAuthResponse(data);
    } catch {
      clearAuthState();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshSession();
  }, []);

  const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
    const data = await authApi.login(credentials);
    applyAuthResponse(data);

    if (!data.activeTenant && data.availableTenants.length > 1) {
      router.push("/select-company");
    } else {
      router.push("/dashboard");
    }
    return data;
  };

  const register = async (data: RegisterRequest): Promise<AuthResponse> => {
    const res = await authApi.register(data);
    applyAuthResponse(res);
    router.push("/dashboard");
    return res;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      clearAuthState();
      router.push("/login");
    }
  };

  const switchTenant = async (tenantId: string): Promise<AuthResponse> => {
    const data = await authApi.switchTenant({ tenantId });
    applyAuthResponse(data);
    router.push("/dashboard");
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        activeTenant,
        availableTenants,
        accessToken,
        tokenType,
        isAuthenticated: !!user && !!accessToken,
        isLoading,
        login,
        register,
        logout,
        switchTenant,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
