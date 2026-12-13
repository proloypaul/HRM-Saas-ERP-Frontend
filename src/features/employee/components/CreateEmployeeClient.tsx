"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { ArrowLeft, Check, Sparkles, UserPlus } from "lucide-react";
import { useCreateEmployee } from "../hooks/useEmployees";
import {
  useBranches,
  useDepartments,
  useDesignations,
  useJobPositions,
} from "@/features/organization/hooks/useOrganization";
import { EmployeeStatus, EmploymentType } from "../types/employee.types";
import { generateModuleCode } from "@/lib/utils/codeGenerator";

interface CreateEmployeeFormValues {
  employeeCode: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  workEmail: string;
  workPhone?: string;
  hireDate: string;
  status: EmployeeStatus;
  employmentType: EmploymentType;
  branchId?: string;
  departmentId?: string;
  designationId?: string;
  jobPositionId?: string;
}

export function CreateEmployeeClient() {
  const router = useRouter();
  const createEmployee = useCreateEmployee();
  const { data: branches = [] } = useBranches();
  const { data: departments = [] } = useDepartments();
  const { data: designations = [] } = useDesignations();
  const { data: positions = [] } = useJobPositions();

  const [step, setStep] = useState<1 | 2>(1);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<CreateEmployeeFormValues>({
    defaultValues: {
      employeeCode: "",
      firstName: "",
      middleName: "",
      lastName: "",
      workEmail: "",
      workPhone: "",
      hireDate: new Date().toISOString().slice(0, 10),
      status: "ACTIVE",
      employmentType: "FULL_TIME",
      branchId: "",
      departmentId: "",
      designationId: "",
      jobPositionId: "",
    },
  });

  const handleNextStep = async () => {
    const valid = await trigger([
      "employeeCode",
      "workEmail",
      "firstName",
      "lastName",
    ]);
    if (valid) {
      setStep(2);
    }
  };

  const onSubmit = async (values: CreateEmployeeFormValues) => {
    const created = await createEmployee.mutateAsync({
      employeeCode: values.employeeCode.trim().toUpperCase(),
      firstName: values.firstName.trim(),
      middleName: values.middleName?.trim() || undefined,
      lastName: values.lastName.trim(),
      workEmail: values.workEmail.trim(),
      workPhone: values.workPhone?.trim() || undefined,
      hireDate: values.hireDate,
      status: values.status,
      employmentType: values.employmentType,
      branchId: values.branchId || undefined,
      departmentId: values.departmentId || undefined,
      designationId: values.designationId || undefined,
      jobPositionId: values.jobPositionId || undefined,
    });
    router.push(`/dashboard/employees/${created.id}`);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/employees" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Directory</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <UserPlus className="w-6 h-6 text-primary" />
          <span>Onboard New Employee</span>
        </h1>
      </div>

      {/* Wizard Steps */}
      <div className="flex items-center gap-4 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`px-3 py-1.5 rounded-lg ${step === 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
        >
          1. Identity & Contact
        </button>
        <button
          type="button"
          onClick={handleNextStep}
          className={`px-3 py-1.5 rounded-lg ${step === 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
        >
          2. Organization Placement
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-card border rounded-2xl p-6 space-y-5 shadow-sm text-xs">
        {step === 1 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-semibold">Employee Code *</label>
              <div className="flex gap-2">
                <input
                  placeholder="EMP-001"
                  {...register("employeeCode", { required: "Employee code is required" })}
                  className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase"
                />
                <button
                  type="button"
                  onClick={() =>
                    setValue("employeeCode", generateModuleCode("EMP"), {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border bg-muted hover:bg-muted/80 font-semibold whitespace-nowrap"
                  title="Auto-generate Employee Code"
                >
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>Auto</span>
                </button>
              </div>
              {errors.employeeCode && (
                <p className="text-destructive text-[11px]">{errors.employeeCode.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Work Email *</label>
              <input
                type="email"
                placeholder="jane@company.com"
                {...register("workEmail", { required: "Work email is required" })}
                className="w-full p-2.5 rounded-xl border bg-background"
              />
              {errors.workEmail && (
                <p className="text-destructive text-[11px]">{errors.workEmail.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="font-semibold">First Name *</label>
              <input
                {...register("firstName", { required: "First name is required" })}
                className="w-full p-2.5 rounded-xl border bg-background"
              />
              {errors.firstName && (
                <p className="text-destructive text-[11px]">{errors.firstName.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Last Name *</label>
              <input
                {...register("lastName", { required: "Last name is required" })}
                className="w-full p-2.5 rounded-xl border bg-background"
              />
              {errors.lastName && (
                <p className="text-destructive text-[11px]">{errors.lastName.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Middle Name</label>
              <input {...register("middleName")} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Work Phone</label>
              <input {...register("workPhone")} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="sm:col-span-2 flex justify-end pt-2">
              <button type="button" onClick={handleNextStep} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
                Next: Placement →
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-semibold">Hire Date *</label>
              <input
                type="date"
                {...register("hireDate", { required: "Hire date is required" })}
                className="w-full p-2.5 rounded-xl border bg-background"
              />
              {errors.hireDate && (
                <p className="text-destructive text-[11px]">{errors.hireDate.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Employment Type</label>
              <select {...register("employmentType")} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERN">Intern</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Initial Status</label>
              <select {...register("status")} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="ACTIVE">Active</option>
                <option value="PROBATION">Probation</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Branch</label>
              <select {...register("branchId")} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Branch</option>
                {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Department</label>
              <select {...register("departmentId")} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Department</option>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Designation</label>
              <select {...register("designationId")} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Designation</option>
                {designations.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
              </select>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold">Job Position</label>
              <select {...register("jobPositionId")} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Job Position</option>
                {positions.map((p) => <option key={p.id} value={p.id}>{p.title} ({p.code})</option>)}
              </select>
            </div>
            <div className="sm:col-span-2 flex justify-between pt-2">
              <button type="button" onClick={() => setStep(1)} className="px-4 py-2 rounded-xl border font-semibold">
                ← Back
              </button>
              <button type="submit" disabled={createEmployee.isPending} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
                <Check className="w-4 h-4" />
                <span>{createEmployee.isPending ? "Creating..." : "Complete Onboarding"}</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
