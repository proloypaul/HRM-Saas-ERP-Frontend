"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, UserPlus } from "lucide-react";
import { useCreateEmployee } from "../hooks/useEmployees";
import {
  useBranches,
  useDepartments,
  useDesignations,
  useJobPositions,
} from "@/features/organization/hooks/useOrganization";
import { EmployeeStatus, EmploymentType } from "../types/employee.types";

export function CreateEmployeeClient() {
  const router = useRouter();
  const createEmployee = useCreateEmployee();
  const { data: branches = [] } = useBranches();
  const { data: departments = [] } = useDepartments();
  const { data: designations = [] } = useDesignations();
  const { data: positions = [] } = useJobPositions();

  const [step, setStep] = useState<1 | 2>(1);
  const [employeeCode, setEmployeeCode] = useState("");
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [workPhone, setWorkPhone] = useState("");

  const [hireDate, setHireDate] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<EmployeeStatus>("ACTIVE");
  const [employmentType, setEmploymentType] = useState<EmploymentType>("FULL_TIME");
  const [branchId, setBranchId] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [designationId, setDesignationId] = useState("");
  const [jobPositionId, setJobPositionId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await createEmployee.mutateAsync({
      employeeCode,
      firstName,
      middleName: middleName || undefined,
      lastName,
      workEmail,
      workPhone: workPhone || undefined,
      hireDate,
      status,
      employmentType,
      branchId: branchId || undefined,
      departmentId: departmentId || undefined,
      designationId: designationId || undefined,
      jobPositionId: jobPositionId || undefined,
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
          onClick={() => setStep(2)}
          className={`px-3 py-1.5 rounded-lg ${step === 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
        >
          2. Organization Placement
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-card border rounded-2xl p-6 space-y-5 shadow-sm text-xs">
        {step === 1 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-semibold">Employee Code *</label>
              <input required placeholder="EMP-001" value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Work Email *</label>
              <input required type="email" placeholder="jane@company.com" value={workEmail} onChange={(e) => setWorkEmail(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">First Name *</label>
              <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Last Name *</label>
              <input required value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Middle Name</label>
              <input value={middleName} onChange={(e) => setMiddleName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Work Phone</label>
              <input value={workPhone} onChange={(e) => setWorkPhone(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="sm:col-span-2 flex justify-end pt-2">
              <button type="button" onClick={() => setStep(2)} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
                Next: Placement →
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-semibold">Hire Date *</label>
              <input required type="date" value={hireDate} onChange={(e) => setHireDate(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Employment Type</label>
              <select value={employmentType} onChange={(e) => setEmploymentType(e.target.value as EmploymentType)} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERN">Intern</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Initial Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as EmployeeStatus)} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="ACTIVE">Active</option>
                <option value="PROBATION">Probation</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Branch</label>
              <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Branch</option>
                {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Department</label>
              <select value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Department</option>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Designation</label>
              <select value={designationId} onChange={(e) => setDesignationId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
                <option value="">Select Designation</option>
                {designations.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
              </select>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold">Job Position</label>
              <select value={jobPositionId} onChange={(e) => setJobPositionId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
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
