export type BranchType = "HEADQUARTERS" | "REGIONAL" | "SATELLITE" | "WAREHOUSE";
export type WorkLocationType = "ON_SITE" | "REMOTE" | "HYBRID" | "CLIENT_SITE";
export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";
export type ReportingRelationshipType = "PRIMARY" | "DOTTED_LINE" | "FUNCTIONAL";

export interface OrganizationProfile {
  id: string;
  tenantId: string;
  legalName: string;
  displayName: string;
  registrationNumber?: string;
  taxId?: string;
  industry?: string;
  website?: string;
  email?: string;
  phone?: string;
  logoUrl?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  fiscalYearStartMonth: number;
  defaultTimezone: string;
  defaultCurrency: string;
  updatedAt?: string;
}

export interface Branch {
  id: string;
  code: string;
  name: string;
  branchType: BranchType;
  email?: string;
  phone?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  timezone: string;
  isHeadquarters: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface WorkLocation {
  id: string;
  branchId?: string;
  branchName?: string;
  code: string;
  name: string;
  locationType: WorkLocationType;
  addressLine1?: string;
  city?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  geofenceRadiusMeters?: number;
  isActive: boolean;
  createdAt: string;
}

export interface Department {
  id: string;
  branchId?: string;
  branchName?: string;
  parentDepartmentId?: string;
  parentDepartmentName?: string;
  code: string;
  name: string;
  description?: string;
  costCenterCode?: string;
  headEmployeeId?: string;
  isActive: boolean;
  createdAt: string;
  children: Department[];
}

export interface Designation {
  id: string;
  code: string;
  title: string;
  level: number;
  gradeBand?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
}

export interface JobPosition {
  id: string;
  departmentId: string;
  departmentName: string;
  designationId: string;
  designationTitle: string;
  branchId?: string;
  branchName?: string;
  workLocationId?: string;
  workLocationName?: string;
  code: string;
  title: string;
  headcountBudget: number;
  filledCount: number;
  employmentType: EmploymentType;
  isActive: boolean;
  createdAt: string;
}

export interface ReportingRelationship {
  id: string;
  positionId: string;
  positionTitle: string;
  reportsToPositionId: string;
  reportsToPositionTitle: string;
  relationshipType: ReportingRelationshipType;
  isActive: boolean;
  createdAt: string;
}

export interface OrganizationStructure {
  profile: OrganizationProfile;
  branches: Branch[];
  locations: WorkLocation[];
  departmentTree: Department[];
  designations: Designation[];
  positions: JobPosition[];
  reportingRelationships: ReportingRelationship[];
}
