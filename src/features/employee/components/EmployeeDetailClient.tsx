"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Briefcase, Edit, FileText, History, Mail, ShieldAlert, UserCheck } from "lucide-react";
import { useEmployeeDetail } from "../hooks/useEmployees";
import { employeeApi } from "../api/employeeApi";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/toast";

export function EmployeeDetailClient({ id }: { id: string }) {
  const { data: emp, isLoading } = useEmployeeDetail(id);
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [inviting, setInviting] = useState(false);

  const handleInvite = async () => {
    try {
      setInviting(true);
      const res = await employeeApi.inviteToErp(id, { roleCode: "EMPLOYEE" });
      showToast(`Invitation sent to ${res.workEmail} (${res.assignedRole})`, "success", "Invited to ERP");
      qc.invalidateQueries({ queryKey: ["employees", "detail", id] });
    } finally {
      setInviting(false);
    }
  };

  const handleTerminate = async () => {
    const reason = prompt("Enter termination reason:", "Resignation / End of contract");
    if (!reason) return;
    await employeeApi.terminateEmployee(id, {
      effectiveDate: new Date().toISOString().slice(0, 10),
      reason,
    });
    showToast("Employee terminated and history recorded", "warning");
    qc.invalidateQueries({ queryKey: ["employees", "detail", id] });
  };

  const handleRejoin = async () => {
    await employeeApi.rejoinEmployee(id, {
      effectiveDate: new Date().toISOString().slice(0, 10),
      reason: "Rejoined organization",
    });
    showToast("Employee rejoined successfully", "success");
    qc.invalidateQueries({ queryKey: ["employees", "detail", id] });
  };

  if (isLoading) return <div className="h-64 bg-muted rounded-2xl animate-pulse" />;
  if (!emp) return <div className="p-8 text-center text-xs text-muted-foreground">Employee not found.</div>;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5">
        <div>
          <Link href="/dashboard/employees" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Directory</span>
          </Link>
          <h1 className="text-2xl font-black text-foreground">{emp.fullName}</h1>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">
            {emp.employeeCode} • {emp.workEmail} • <span className="font-bold text-foreground">{emp.status}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {!emp.userId && (
            <button
              type="button"
              onClick={handleInvite}
              disabled={inviting}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{inviting ? "Sending..." : "Invite to ERP"}</span>
            </button>
          )}
          <Link href={`/dashboard/employees/${id}/edit`} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border bg-card hover:bg-muted">
            <Edit className="w-3.5 h-3.5" />
            <span>Edit</span>
          </Link>
          <Link href={`/dashboard/employees/${id}/documents`} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border bg-card hover:bg-muted">
            <FileText className="w-3.5 h-3.5" />
            <span>Documents</span>
          </Link>
          <Link href={`/dashboard/employees/${id}/history`} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border bg-card hover:bg-muted">
            <History className="w-3.5 h-3.5" />
            <span>History</span>
          </Link>
          {emp.status === "TERMINATED" || emp.status === "RESIGNED" ? (
            <button type="button" onClick={handleRejoin} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Rejoin</span>
            </button>
          ) : (
            <button type="button" onClick={handleTerminate} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-700">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Terminate</span>
            </button>
          )}
        </div>
      </div>

      {/* Employment & Personal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="bg-card border rounded-2xl p-5 space-y-3 shadow-sm">
          <h2 className="font-bold text-sm flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            <span>Employment Information</span>
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <div><span className="text-muted-foreground block">Department</span><span className="font-semibold">{emp.departmentName || "—"}</span></div>
            <div><span className="text-muted-foreground block">Designation</span><span className="font-semibold">{emp.designationTitle || "—"}</span></div>
            <div><span className="text-muted-foreground block">Branch</span><span className="font-semibold">{emp.branchName || "—"}</span></div>
            <div><span className="text-muted-foreground block">Job Position</span><span className="font-semibold">{emp.jobPositionTitle || "—"}</span></div>
            <div><span className="text-muted-foreground block">Hire Date</span><span className="font-semibold">{emp.hireDate}</span></div>
            <div><span className="text-muted-foreground block">Employment Type</span><span className="font-semibold">{emp.employmentType}</span></div>
          </div>
        </div>

        <div className="bg-card border rounded-2xl p-5 space-y-3 shadow-sm">
          <h2 className="font-bold text-sm">Personal Information</h2>
          <div className="grid grid-cols-2 gap-2.5">
            <div><span className="text-muted-foreground block">Gender</span><span className="font-semibold">{emp.profile?.gender || "—"}</span></div>
            <div><span className="text-muted-foreground block">Marital Status</span><span className="font-semibold">{emp.profile?.maritalStatus || "—"}</span></div>
            <div><span className="text-muted-foreground block">Nationality</span><span className="font-semibold">{emp.profile?.nationality || "—"}</span></div>
            <div><span className="text-muted-foreground block">Blood Group</span><span className="font-semibold">{emp.profile?.bloodGroup || "—"}</span></div>
            <div><span className="text-muted-foreground block">Date of Birth</span><span className="font-semibold">{emp.profile?.dateOfBirth || "—"}</span></div>
            <div><span className="text-muted-foreground block">ERP Account</span><span className="font-semibold">{emp.userId ? "Linked" : "Not Invited"}</span></div>
          </div>
        </div>
      </div>

      {/* Sub-resource summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-card border rounded-2xl p-4 space-y-2">
          <h3 className="font-bold">Emergency Contacts ({emp.emergencyContacts.length})</h3>
          {emp.emergencyContacts.length === 0 ? <p className="text-muted-foreground">None recorded</p> : emp.emergencyContacts.map((ec) => (
            <div key={ec.id} className="p-2 rounded-lg bg-muted/30">
              <div className="font-semibold">{ec.name} ({ec.relationship})</div>
              <div className="text-muted-foreground">{ec.phone}</div>
            </div>
          ))}
        </div>

        <div className="bg-card border rounded-2xl p-4 space-y-2">
          <h3 className="font-bold">Education ({emp.educations.length})</h3>
          {emp.educations.length === 0 ? <p className="text-muted-foreground">None recorded</p> : emp.educations.map((ed) => (
            <div key={ed.id} className="p-2 rounded-lg bg-muted/30">
              <div className="font-semibold">{ed.degree}</div>
              <div className="text-muted-foreground">{ed.institutionName}</div>
            </div>
          ))}
        </div>

        <div className="bg-card border rounded-2xl p-4 space-y-2">
          <h3 className="font-bold">Experience ({emp.experiences.length})</h3>
          {emp.experiences.length === 0 ? <p className="text-muted-foreground">None recorded</p> : emp.experiences.map((ex) => (
            <div key={ex.id} className="p-2 rounded-lg bg-muted/30">
              <div className="font-semibold">{ex.jobTitle}</div>
              <div className="text-muted-foreground">{ex.companyName}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
