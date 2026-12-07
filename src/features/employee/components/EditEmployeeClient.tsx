"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { useEmployeeDetail, useUpdateEmployee } from "../hooks/useEmployees";
import { useBranches, useDepartments, useDesignations } from "@/features/organization/hooks/useOrganization";
import { useToast } from "@/components/ui/toast";

export function EditEmployeeClient({ id }: { id: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const { data: emp, isLoading } = useEmployeeDetail(id);
  const updateEmp = useUpdateEmployee(id);
  const { data: branches = [] } = useBranches();
  const { data: departments = [] } = useDepartments();
  const { data: designations = [] } = useDesignations();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [workPhone, setWorkPhone] = useState("");
  const [branchId, setBranchId] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [designationId, setDesignationId] = useState("");

  useEffect(() => {
    if (emp) {
      setFirstName(emp.firstName);
      setLastName(emp.lastName);
      setWorkEmail(emp.workEmail);
      setWorkPhone(emp.workPhone || "");
      setBranchId(emp.branchId || "");
      setDepartmentId(emp.departmentId || "");
      setDesignationId(emp.designationId || "");
    }
  }, [emp]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateEmp.mutateAsync({
      firstName,
      lastName,
      workEmail,
      workPhone: workPhone || undefined,
      branchId: branchId || undefined,
      departmentId: departmentId || undefined,
      designationId: designationId || undefined,
    });
    showToast("Employee updated successfully", "success");
    router.push(`/dashboard/employees/${id}`);
  };

  if (isLoading) return <div className="h-48 bg-muted rounded-2xl animate-pulse" />;

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href={`/dashboard/employees/${id}`} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Employee</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground">Edit Employee</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="font-semibold">First Name *</label>
            <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Last Name *</label>
            <input required value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Work Email *</label>
            <input required type="email" value={workEmail} onChange={(e) => setWorkEmail(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Work Phone</label>
            <input value={workPhone} onChange={(e) => setWorkPhone(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Branch</label>
            <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
              <option value="">None</option>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Department</label>
            <select value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
              <option value="">None</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="font-semibold">Designation</label>
            <select value={designationId} onChange={(e) => setDesignationId(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background">
              <option value="">None</option>
              {designations.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
            </select>
          </div>
        </div>
        <button type="submit" disabled={updateEmp.isPending} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Save className="w-4 h-4" />
          <span>{updateEmp.isPending ? "Saving..." : "Save Changes"}</span>
        </button>
      </form>
    </div>
  );
}
