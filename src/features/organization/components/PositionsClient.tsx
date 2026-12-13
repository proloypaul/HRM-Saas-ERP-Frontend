"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Briefcase, Link2, Plus, Trash2 } from "lucide-react";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import {
  useCreateJobPosition,
  useCreateReportingRelationship,
  useDeleteJobPosition,
  useDeleteReportingRelationship,
  useDepartments,
  useDesignations,
  useJobPositions,
  useReportingRelationships,
} from "../hooks/useOrganization";
import { EmploymentType, ReportingRelationshipType } from "../types/organization.types";

export function PositionsClient() {
  const { data: positions = [], isLoading } = useJobPositions();
  const { data: departments = [] } = useDepartments();
  const { data: designations = [] } = useDesignations();
  const { data: relationships = [] } = useReportingRelationships();

  const createPos = useCreateJobPosition();
  const deletePos = useDeleteJobPosition();
  const createRel = useCreateReportingRelationship();
  const deleteRel = useDeleteReportingRelationship();

  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [designationId, setDesignationId] = useState("");
  const [headcountBudget, setHeadcountBudget] = useState(1);
  const [employmentType, setEmploymentType] = useState<EmploymentType>("FULL_TIME");
  const [error, setError] = useState<string | null>(null);

  const [posId, setPosId] = useState("");
  const [reportsToId, setReportsToId] = useState("");
  const [relType, setRelType] = useState<ReportingRelationshipType>("PRIMARY");

  const handleCreatePos = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createPos.mutateAsync({
        code,
        title,
        departmentId,
        designationId,
        headcountBudget,
        employmentType,
      });
      setCode("");
      setTitle("");
    } catch (err: any) {
      setError(err.message || "Failed to create job position");
    }
  };

  const handleCreateRel = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createRel.mutateAsync({
        positionId: posId,
        reportsToPositionId: reportsToId,
        relationshipType: relType,
      });
      setPosId("");
      setReportsToId("");
    } catch (err: any) {
      setError(err.message || "Failed to create reporting relationship");
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/organization" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Organization</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-primary" />
          <span>Job Positions & Reporting Lines</span>
        </h1>
      </div>

      {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs">{error}</div>}

      <form onSubmit={handleCreatePos} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Create Job Position</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. POS-ENG-01)" value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="POS" onGenerate={setCode} title="Auto-generate Position Code" />
          </div>
          <input required placeholder="Position Title" value={title} onChange={(e) => setTitle(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <select required value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} className="p-2.5 rounded-xl border bg-background">
            <option value="">Select Department *</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <select required value={designationId} onChange={(e) => setDesignationId(e.target.value)} className="p-2.5 rounded-xl border bg-background">
            <option value="">Select Designation *</option>
            {designations.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
          </select>
          <input type="number" min={1} value={headcountBudget} onChange={(e) => setHeadcountBudget(Number(e.target.value))} placeholder="Headcount" className="p-2.5 rounded-xl border bg-background" />
          <select value={employmentType} onChange={(e) => setEmploymentType(e.target.value as EmploymentType)} className="p-2.5 rounded-xl border bg-background">
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
            <option value="INTERN">Intern</option>
          </select>
        </div>
        <button type="submit" disabled={createPos.isPending} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{createPos.isPending ? "Creating..." : "Create Position"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card overflow-x-auto shadow-sm">
        {isLoading ? (
          <div className="p-6 text-xs text-muted-foreground">Loading positions...</div>
        ) : (
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
              <tr>
                <th className="p-3.5">Position</th>
                <th className="p-3.5">Department</th>
                <th className="p-3.5">Designation</th>
                <th className="p-3.5">Headcount</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {positions.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30">
                  <td className="p-3.5">
                    <span className="font-bold text-foreground">{p.title}</span>
                    <span className="ml-2 font-mono text-[11px] text-muted-foreground">({p.code})</span>
                  </td>
                  <td className="p-3.5">{p.departmentName}</td>
                  <td className="p-3.5">{p.designationTitle}</td>
                  <td className="p-3.5">{p.filledCount} / {p.headcountBudget}</td>
                  <td className="p-3.5 text-right">
                    <button type="button" onClick={() => deletePos.mutate(p.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Reporting Relationships */}
      <div className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm flex items-center gap-2">
          <Link2 className="w-4 h-4 text-primary" />
          <span>Reporting Relationships</span>
        </h2>

        <form onSubmit={handleCreateRel} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select required value={posId} onChange={(e) => setPosId(e.target.value)} className="p-2.5 rounded-xl border bg-background">
            <option value="">Position *</option>
            {positions.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
          <select required value={reportsToId} onChange={(e) => setReportsToId(e.target.value)} className="p-2.5 rounded-xl border bg-background">
            <option value="">Reports To *</option>
            {positions.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
          <select value={relType} onChange={(e) => setRelType(e.target.value as ReportingRelationshipType)} className="p-2.5 rounded-xl border bg-background">
            <option value="PRIMARY">Primary</option>
            <option value="DOTTED_LINE">Dotted Line</option>
            <option value="FUNCTIONAL">Functional</option>
          </select>
          <button type="submit" disabled={createRel.isPending} className="px-4 py-2 rounded-xl bg-secondary text-secondary-foreground font-semibold">
            Link Reporting Line
          </button>
        </form>

        <div className="divide-y border rounded-xl overflow-hidden">
          {relationships.map((r) => (
            <div key={r.id} className="p-3 flex items-center justify-between">
              <div>
                <span className="font-bold">{r.positionTitle}</span>
                <span className="mx-2 text-muted-foreground">→ reports to →</span>
                <span className="font-bold">{r.reportsToPositionTitle}</span>
                <span className="ml-2 px-2 py-0.5 rounded bg-muted text-[10px] font-semibold">{r.relationshipType}</span>
              </div>
              <button type="button" onClick={() => deleteRel.mutate(r.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
