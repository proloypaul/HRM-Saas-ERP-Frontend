import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import {
  Branch,
  Department,
  Designation,
  JobPosition,
  OrganizationProfile,
  OrganizationStructure,
  ReportingRelationship,
  WorkLocation,
} from "../types/organization.types";

export const organizationApi = {
  // Profile
  getProfile: async () => {
    const res = await apiClient.get<ApiResponse<OrganizationProfile>>(
      endpoints.v1.organization.profile()
    );
    return res.data.data;
  },
  updateProfile: async (payload: Partial<OrganizationProfile>) => {
    const res = await apiClient.put<ApiResponse<OrganizationProfile>>(
      endpoints.v1.organization.profile(),
      payload
    );
    return res.data.data;
  },

  // Branches
  listBranches: async () => {
    const res = await apiClient.get<ApiResponse<Branch[]>>(
      endpoints.v1.organization.branches()
    );
    return res.data.data;
  },
  createBranch: async (payload: Partial<Branch>) => {
    const res = await apiClient.post<ApiResponse<Branch>>(
      endpoints.v1.organization.branches(),
      payload
    );
    return res.data.data;
  },
  updateBranch: async (id: string, payload: Partial<Branch>) => {
    const res = await apiClient.put<ApiResponse<Branch>>(
      endpoints.v1.organization.branchById(id),
      payload
    );
    return res.data.data;
  },
  deleteBranch: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(endpoints.v1.organization.branchById(id));
  },

  // Work Locations
  listLocations: async () => {
    const res = await apiClient.get<ApiResponse<WorkLocation[]>>(
      endpoints.v1.organization.locations()
    );
    return res.data.data;
  },
  createLocation: async (payload: Partial<WorkLocation>) => {
    const res = await apiClient.post<ApiResponse<WorkLocation>>(
      endpoints.v1.organization.locations(),
      payload
    );
    return res.data.data;
  },
  updateLocation: async (id: string, payload: Partial<WorkLocation>) => {
    const res = await apiClient.put<ApiResponse<WorkLocation>>(
      endpoints.v1.organization.locationById(id),
      payload
    );
    return res.data.data;
  },
  deleteLocation: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(endpoints.v1.organization.locationById(id));
  },

  // Departments
  listDepartments: async () => {
    const res = await apiClient.get<ApiResponse<Department[]>>(
      endpoints.v1.organization.departments()
    );
    return res.data.data;
  },
  getDepartmentTree: async () => {
    const res = await apiClient.get<ApiResponse<Department[]>>(
      endpoints.v1.organization.departmentsTree()
    );
    return res.data.data;
  },
  createDepartment: async (payload: Partial<Department>) => {
    const res = await apiClient.post<ApiResponse<Department>>(
      endpoints.v1.organization.departments(),
      payload
    );
    return res.data.data;
  },
  updateDepartment: async (id: string, payload: Partial<Department>) => {
    const res = await apiClient.put<ApiResponse<Department>>(
      endpoints.v1.organization.departmentById(id),
      payload
    );
    return res.data.data;
  },
  deleteDepartment: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(endpoints.v1.organization.departmentById(id));
  },

  // Designations
  listDesignations: async () => {
    const res = await apiClient.get<ApiResponse<Designation[]>>(
      endpoints.v1.organization.designations()
    );
    return res.data.data;
  },
  createDesignation: async (payload: Partial<Designation>) => {
    const res = await apiClient.post<ApiResponse<Designation>>(
      endpoints.v1.organization.designations(),
      payload
    );
    return res.data.data;
  },
  updateDesignation: async (id: string, payload: Partial<Designation>) => {
    const res = await apiClient.put<ApiResponse<Designation>>(
      endpoints.v1.organization.designationById(id),
      payload
    );
    return res.data.data;
  },
  deleteDesignation: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(endpoints.v1.organization.designationById(id));
  },

  // Job Positions
  listPositions: async () => {
    const res = await apiClient.get<ApiResponse<JobPosition[]>>(
      endpoints.v1.organization.positions()
    );
    return res.data.data;
  },
  createPosition: async (payload: Partial<JobPosition>) => {
    const res = await apiClient.post<ApiResponse<JobPosition>>(
      endpoints.v1.organization.positions(),
      payload
    );
    return res.data.data;
  },
  updatePosition: async (id: string, payload: Partial<JobPosition>) => {
    const res = await apiClient.put<ApiResponse<JobPosition>>(
      endpoints.v1.organization.positionById(id),
      payload
    );
    return res.data.data;
  },
  deletePosition: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(endpoints.v1.organization.positionById(id));
  },

  // Reporting Relationships
  listReportingRelationships: async () => {
    const res = await apiClient.get<ApiResponse<ReportingRelationship[]>>(
      endpoints.v1.organization.reportingRelationships()
    );
    return res.data.data;
  },
  createReportingRelationship: async (payload: {
    positionId: string;
    reportsToPositionId: string;
    relationshipType?: string;
  }) => {
    const res = await apiClient.post<ApiResponse<ReportingRelationship>>(
      endpoints.v1.organization.reportingRelationships(),
      payload
    );
    return res.data.data;
  },
  deleteReportingRelationship: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(
      endpoints.v1.organization.reportingRelationshipById(id)
    );
  },

  // Unified Structure
  getStructure: async () => {
    const res = await apiClient.get<ApiResponse<OrganizationStructure>>(
      endpoints.v1.organization.structure()
    );
    return res.data.data;
  },
};
