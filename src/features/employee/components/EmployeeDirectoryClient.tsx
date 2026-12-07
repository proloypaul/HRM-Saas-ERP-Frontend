"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Users } from "lucide-react";
import { useEmployees } from "../hooks/useEmployees";
import { useBranches, useDepartments } from "@/features/organization/hooks/useOrganization";
import { EmployeeStatus } from "../types/employee.types";

export function EmployeeDirectoryClient() {
  const [search, setSearch] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [status, setStatus] = useState<string>("");
  const [page, setPage] = useState(0);

  const { data: departments = [] } = useDepartments();
  const { data: branches = [] } = useBranches();
  const { data, isLoading } = useEmployees({
    q: search || undefined,
    departmentId: departmentId || undefined,
    branchId: branchId || undefined,
    status: (status as EmployeeStatus) || undefined,
    page,
    size: 20,
  });

  const employees = data?.content || [];

  const getStatusBadge = (s: EmployeeStatus) => {
    switch (s) {
      case "ACTIVE":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300";
      case "PROBATION":
        return "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300";
      case "ON_LEAVE":
        return "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300";
      case "TERMINATED":
      case "RESIGNED":
        return "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5">
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            <span>Employee Directory</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage company workforce, organizational placements, and ERP access.
          </p>
        </div>
        <Link
          href="/dashboard/employees/create"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow hover:bg-primary/90 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard Employee</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search name, code, email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            className="w-full pl-9 pr-3 py-2 rounded-xl border bg-card"
          />
        </div>
        <select
          value={departmentId}
          onChange={(e) => {
            setDepartmentId(e.target.value);
            setPage(0);
          }}
          className="p-2 rounded-xl border bg-card"
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <select
          value={branchId}
          onChange={(e) => {
            setBranchId(e.target.value);
            setPage(0);
          }}
          className="p-2 rounded-xl border bg-card"
        >
          <option value="">All Branches</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
          className="p-2 rounded-xl border bg-card"
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="PROBATION">Probation</option>
          <option value="ON_LEAVE">On Leave</option>
          <option value="SUSPENDED">Suspended</option>
          <option value="TERMINATED">Terminated</option>
          <option value="RESIGNED">Resigned</option>
        </select>
      </div>

      {/* Table */}
      <div className="border rounded-2xl bg-card overflow-x-auto shadow-sm">
        {isLoading ? (
          <div className="p-8 text-center text-xs text-muted-foreground animate-pulse">
            Loading employee directory...
          </div>
        ) : employees.length === 0 ? (
          <div className="p-10 text-center text-xs text-muted-foreground">
            No employees found matching your filters.
          </div>
        ) : (
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
              <tr>
                <th className="p-3.5">Employee</th>
                <th className="p-3.5">Code</th>
                <th className="p-3.5">Department & Designation</th>
                <th className="p-3.5">Branch</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-muted/30 transition">
                  <td className="p-3.5">
                    <Link href={`/dashboard/employees/${emp.id}`} className="font-bold text-foreground hover:text-primary">
                      {emp.fullName}
                    </Link>
                    <div className="text-[11px] text-muted-foreground">{emp.workEmail}</div>
                  </td>
                  <td className="p-3.5 font-mono">{emp.employeeCode}</td>
                  <td className="p-3.5">
                    <div className="font-medium text-foreground">{emp.departmentName || "—"}</div>
                    <div className="text-[11px] text-muted-foreground">{emp.designationTitle || "—"}</div>
                  </td>
                  <td className="p-3.5 text-muted-foreground">{emp.branchName || "—"}</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getStatusBadge(emp.status)}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <Link
                      href={`/dashboard/employees/${emp.id}`}
                      className="text-primary font-semibold hover:underline"
                    >
                      View Profile →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            Page {data.number + 1} of {data.totalPages} ({data.totalElements} employees)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="px-3 py-1.5 rounded-lg border bg-card disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page + 1 >= data.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg border bg-card disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
