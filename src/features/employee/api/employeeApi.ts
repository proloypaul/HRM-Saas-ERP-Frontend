import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import {
  EmployeeAddress,
  EmployeeBankAccount,
  EmployeeContact,
  EmployeeDetail,
  EmployeeDocument,
  EmployeeEducation,
  EmployeeEmergencyContact,
  EmployeeExperience,
  EmployeeHistory,
  EmployeeProfile,
  EmployeeStatus,
  EmployeeSummary,
  EmploymentType,
  PageResponse,
} from "../types/employee.types";

export const employeeApi = {
  listEmployees: async (params?: {
    q?: string;
    departmentId?: string;
    branchId?: string;
    designationId?: string;
    status?: EmployeeStatus;
    employmentType?: EmploymentType;
    page?: number;
    size?: number;
  }) => {
    const res = await apiClient.get<ApiResponse<PageResponse<EmployeeSummary>>>(
      endpoints.v1.employees.list(),
      { params }
    );
    return res.data.data;
  },

  createEmployee: async (payload: Record<string, unknown>) => {
    const res = await apiClient.post<ApiResponse<EmployeeSummary>>(
      endpoints.v1.employees.create(),
      payload
    );
    return res.data.data;
  },

  getEmployeeDetails: async (id: string) => {
    const res = await apiClient.get<ApiResponse<EmployeeDetail>>(
      endpoints.v1.employees.byId(id)
    );
    return res.data.data;
  },

  updateEmployee: async (id: string, payload: Record<string, unknown>) => {
    const res = await apiClient.put<ApiResponse<EmployeeSummary>>(
      endpoints.v1.employees.byId(id),
      payload
    );
    return res.data.data;
  },

  deleteEmployee: async (id: string) => {
    await apiClient.delete<ApiResponse<void>>(endpoints.v1.employees.byId(id));
  },

  updateProfile: async (id: string, payload: Partial<EmployeeProfile>) => {
    const res = await apiClient.put<ApiResponse<EmployeeProfile>>(
      endpoints.v1.employees.profile(id),
      payload
    );
    return res.data.data;
  },

  addAddress: async (id: string, payload: Partial<EmployeeAddress>) => {
    const res = await apiClient.post<ApiResponse<EmployeeAddress>>(
      endpoints.v1.employees.addresses(id),
      payload
    );
    return res.data.data;
  },

  deleteAddress: async (id: string, subId: string) => {
    await apiClient.delete(endpoints.v1.employees.addressById(id, subId));
  },

  addContact: async (id: string, payload: Partial<EmployeeContact>) => {
    const res = await apiClient.post<ApiResponse<EmployeeContact>>(
      endpoints.v1.employees.contacts(id),
      payload
    );
    return res.data.data;
  },

  addEmergencyContact: async (id: string, payload: Partial<EmployeeEmergencyContact>) => {
    const res = await apiClient.post<ApiResponse<EmployeeEmergencyContact>>(
      endpoints.v1.employees.emergencyContacts(id),
      payload
    );
    return res.data.data;
  },

  deleteEmergencyContact: async (id: string, subId: string) => {
    await apiClient.delete(endpoints.v1.employees.emergencyContactById(id, subId));
  },

  addEducation: async (id: string, payload: Partial<EmployeeEducation>) => {
    const res = await apiClient.post<ApiResponse<EmployeeEducation>>(
      endpoints.v1.employees.educations(id),
      payload
    );
    return res.data.data;
  },

  deleteEducation: async (id: string, subId: string) => {
    await apiClient.delete(endpoints.v1.employees.educationById(id, subId));
  },

  addExperience: async (id: string, payload: Partial<EmployeeExperience>) => {
    const res = await apiClient.post<ApiResponse<EmployeeExperience>>(
      endpoints.v1.employees.experiences(id),
      payload
    );
    return res.data.data;
  },

  deleteExperience: async (id: string, subId: string) => {
    await apiClient.delete(endpoints.v1.employees.experienceById(id, subId));
  },

  addBankAccount: async (id: string, payload: Partial<EmployeeBankAccount>) => {
    const res = await apiClient.post<ApiResponse<EmployeeBankAccount>>(
      endpoints.v1.employees.bankAccounts(id),
      payload
    );
    return res.data.data;
  },

  presignUpload: async (
    id: string,
    payload: { fileName: string; contentType: string; category: "AVATAR" | "DOCUMENT" }
  ) => {
    const res = await apiClient.post<ApiResponse<{ uploadUrl: string; s3Key: string }>>(
      endpoints.v1.employees.presignUpload(id),
      payload
    );
    return res.data.data;
  },

  listDocuments: async (id: string) => {
    const res = await apiClient.get<ApiResponse<EmployeeDocument[]>>(
      endpoints.v1.employees.documents(id)
    );
    return res.data.data;
  },

  addDocument: async (id: string, payload: Partial<EmployeeDocument>) => {
    const res = await apiClient.post<ApiResponse<EmployeeDocument>>(
      endpoints.v1.employees.documents(id),
      payload
    );
    return res.data.data;
  },

  deleteDocument: async (id: string, subId: string) => {
    await apiClient.delete(endpoints.v1.employees.documentById(id, subId));
  },

  changeStatus: async (
    id: string,
    payload: { newStatus: EmployeeStatus; effectiveDate: string; reason?: string }
  ) => {
    const res = await apiClient.post<ApiResponse<EmployeeSummary>>(
      endpoints.v1.employees.status(id),
      payload
    );
    return res.data.data;
  },

  terminateEmployee: async (id: string, payload: { effectiveDate: string; reason?: string }) => {
    const res = await apiClient.post<ApiResponse<EmployeeSummary>>(
      endpoints.v1.employees.terminate(id),
      payload
    );
    return res.data.data;
  },

  rejoinEmployee: async (id: string, payload: { effectiveDate: string; reason?: string }) => {
    const res = await apiClient.post<ApiResponse<EmployeeSummary>>(
      endpoints.v1.employees.rejoin(id),
      payload
    );
    return res.data.data;
  },

  getHistory: async (id: string) => {
    const res = await apiClient.get<ApiResponse<EmployeeHistory>>(
      endpoints.v1.employees.history(id)
    );
    return res.data.data;
  },

  inviteToErp: async (id: string, payload?: { roleId?: string; roleCode?: string }) => {
    const res = await apiClient.post<
      ApiResponse<{ employeeId: string; userId: string; workEmail: string; assignedRole: string; invitationStatus: string }>
    >(endpoints.v1.employees.invite(id), payload || {});
    return res.data.data;
  },
};
