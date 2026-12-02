"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { organizationApi } from "../api/organizationApi";
import {
  Branch,
  Department,
  Designation,
  JobPosition,
  OrganizationProfile,
  WorkLocation,
} from "../types/organization.types";

export const ORG_QUERY_KEYS = {
  profile: ["organization", "profile"] as const,
  branches: ["organization", "branches"] as const,
  locations: ["organization", "locations"] as const,
  departments: ["organization", "departments"] as const,
  departmentTree: ["organization", "departments", "tree"] as const,
  designations: ["organization", "designations"] as const,
  positions: ["organization", "positions"] as const,
  reporting: ["organization", "reporting"] as const,
  structure: ["organization", "structure"] as const,
};

export function useOrganizationProfile() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.profile, queryFn: organizationApi.getProfile });
}

export function useUpdateOrganizationProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<OrganizationProfile>) => organizationApi.updateProfile(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.profile });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useBranches() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.branches, queryFn: organizationApi.listBranches });
}

export function useCreateBranch() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<Branch>) => organizationApi.createBranch(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.branches });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useUpdateBranch() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Branch> }) =>
      organizationApi.updateBranch(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.branches });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDeleteBranch() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deleteBranch(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.branches });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useWorkLocations() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.locations, queryFn: organizationApi.listLocations });
}

export function useCreateWorkLocation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<WorkLocation>) => organizationApi.createLocation(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.locations });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDeleteWorkLocation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deleteLocation(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.locations });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDepartments() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.departments, queryFn: organizationApi.listDepartments });
}

export function useDepartmentTree() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.departmentTree, queryFn: organizationApi.getDepartmentTree });
}

export function useCreateDepartment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<Department>) => organizationApi.createDepartment(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.departments });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.departmentTree });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useUpdateDepartment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Department> }) =>
      organizationApi.updateDepartment(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.departments });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.departmentTree });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDeleteDepartment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deleteDepartment(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.departments });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.departmentTree });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDesignations() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.designations, queryFn: organizationApi.listDesignations });
}

export function useCreateDesignation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<Designation>) => organizationApi.createDesignation(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.designations });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDeleteDesignation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deleteDesignation(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.designations });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useJobPositions() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.positions, queryFn: organizationApi.listPositions });
}

export function useCreateJobPosition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<JobPosition>) => organizationApi.createPosition(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.positions });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDeleteJobPosition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deletePosition(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.positions });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useReportingRelationships() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.reporting, queryFn: organizationApi.listReportingRelationships });
}

export function useCreateReportingRelationship() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: { positionId: string; reportsToPositionId: string; relationshipType?: string }) =>
      organizationApi.createReportingRelationship(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.reporting });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useDeleteReportingRelationship() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deleteReportingRelationship(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.reporting });
      qc.invalidateQueries({ queryKey: ORG_QUERY_KEYS.structure });
    },
  });
}

export function useOrganizationStructure() {
  return useQuery({ queryKey: ORG_QUERY_KEYS.structure, queryFn: organizationApi.getStructure });
}
