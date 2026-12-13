"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FolderTree, Plus, Trash2 } from "lucide-react";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import {
  useBranches,
  useCreateDepartment,
  useDeleteDepartment,
  useDepartments,
} from "../hooks/useOrganization";

export function DepartmentsClient() {
  const { data: departments = [], isLoading } = useDepartments();
  const { data: branches = [] } = useBranches();
  const createDept = useCreateDepartment();
  const deleteDept = useDeleteDepartment();

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [parentDepartmentId, setParentDepartmentId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [costCenterCode, setCostCenterCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createDept.mutateAsync({
        code,
        name,
        parentDepartmentId: parentDepartmentId || undefined,
        branchId: branchId || undefined,
        costCenterCode: costCenterCode || undefined,
      });
      setCode("");
      setName("");
      setParentDepartmentId("");
      setCostCenterCode("");
    } catch (err: any) {
      setError(err.message || "Failed to create department");
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5 flex items-center justify-between">
        <div>
          <Link href="/dashboard/organization" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Organization</span>
          </Link>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <FolderTree className="w-6 h-6 text-primary" />
            <span>Departments & Hierarchy</span>
          </h1>
        </div>
        <Link href="/dashboard/organization/structure" className="px-3.5 py-2 rounded-xl bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition">
          View Hierarchy Tree →
        </Link>
      </div>

      <form onSubmit={handleCreate} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Create Department</h2>
        {error && <div className="p-3 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. ENG)" value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="DEPT" onGenerate={setCode} title="Auto-generate Department Code" />
          </div>
          <input required placeholder="Department Name" value={name} onChange={(e) => setName(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <select value={parentDepartmentId} onChange={(e) => setParentDepartmentId(e.target.value)} className="p-2.5 rounded-xl border bg-background">
            <option value="">No Parent (Root Department)</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
            ))}
          </select>
          <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className="p-2.5 rounded-xl border bg-background">
            <option value="">All Branches</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
          <input placeholder="Cost Center Code" value={costCenterCode} onChange={(e) => setCostCenterCode(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
        </div>
        <button type="submit" disabled={createDept.isPending} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{createDept.isPending ? "Creating..." : "Create Department"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card overflow-x-auto shadow-sm">
        {isLoading ? (
          <div className="p-6 text-xs text-muted-foreground">Loading departments...</div>
        ) : (
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
              <tr>
                <th className="p-3.5">Department</th>
                <th className="p-3.5">Parent Department</th>
                <th className="p-3.5">Branch</th>
                <th className="p-3.5">Cost Center</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {departments.map((d) => (
                <tr key={d.id} className="hover:bg-muted/30">
                  <td className="p-3.5">
                    <span className="font-bold text-foreground">{d.name}</span>
                    <span className="ml-2 font-mono text-[11px] text-muted-foreground">({d.code})</span>
                  </td>
                  <td className="p-3.5 text-muted-foreground">{d.parentDepartmentName || "Root"}</td>
                  <td className="p-3.5 text-muted-foreground">{d.branchName || "—"}</td>
                  <td className="p-3.5 font-mono text-muted-foreground">{d.costCenterCode || "—"}</td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={async () => {
                        setError(null);
                        try {
                          await deleteDept.mutateAsync(d.id);
                        } catch (err: any) {
                          setError(err.message || "Cannot delete department");
                        }
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
