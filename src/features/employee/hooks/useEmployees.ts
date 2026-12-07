"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { employeeApi } from "../api/employeeApi";
import { EmployeeStatus, EmploymentType } from "../types/employee.types";

export const EMPLOYEE_QUERY_KEYS = {
  list: (params?: Record<string, unknown>) => ["employees", "list", params] as const,
  detail: (id: string) => ["employees", "detail", id] as const,
  documents: (id: string) => ["employees", "documents", id] as const,
  history: (id: string) => ["employees", "history", id] as const,
};

export function useEmployees(params?: {
  q?: string;
  departmentId?: string;
  branchId?: string;
  designationId?: string;
  status?: EmployeeStatus;
  employmentType?: EmploymentType;
  page?: number;
  size?: number;
}) {
  return useQuery({
    queryKey: EMPLOYEE_QUERY_KEYS.list(params),
    queryFn: () => employeeApi.listEmployees(params),
  });
}

export function useEmployeeDetail(id: string) {
  return useQuery({
    queryKey: EMPLOYEE_QUERY_KEYS.detail(id),
    queryFn: () => employeeApi.getEmployeeDetails(id),
    enabled: !!id,
  });
}

export function useCreateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) => employeeApi.createEmployee(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["employees", "list"] });
    },
  });
}

export function useUpdateEmployee(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) => employeeApi.updateEmployee(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: EMPLOYEE_QUERY_KEYS.detail(id) });
      qc.invalidateQueries({ queryKey: ["employees", "list"] });
    },
  });
}

export function useEmployeeDocuments(id: string) {
  return useQuery({
    queryKey: EMPLOYEE_QUERY_KEYS.documents(id),
    queryFn: () => employeeApi.listDocuments(id),
    enabled: !!id,
  });
}

export function useEmployeeHistory(id: string) {
  return useQuery({
    queryKey: EMPLOYEE_QUERY_KEYS.history(id),
    queryFn: () => employeeApi.getHistory(id),
    enabled: !!id,
  });
}
