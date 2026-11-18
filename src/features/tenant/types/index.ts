export type TenantStatus = "PENDING" | "ACTIVE" | "SUSPENDED" | "CANCELLED";
export type DomainType = "SUBDOMAIN" | "CUSTOM";

export interface TenantDomain {
  id: string;
  tenantId: string;
  domain: string;
  domainType: DomainType;
  primary: boolean;
  verified: boolean;
  verificationToken?: string;
  verifiedAt?: string;
  createdAt: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  legalName?: string;
  companyEmail: string;
  phone?: string;
  status: TenantStatus;
  timezone: string;
  currency: string;
  domains: TenantDomain[];
  settings?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateTenantPayload {
  name: string;
  slug: string;
  legalName?: string;
  companyEmail: string;
  phone?: string;
  timezone?: string;
  currency?: string;
}

export interface UpdateTenantPayload {
  name?: string;
  legalName?: string;
  companyEmail?: string;
  phone?: string;
  timezone?: string;
  currency?: string;
}

export interface RegisterDomainPayload {
  domain: string;
  domainType: DomainType;
  primary?: boolean;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
