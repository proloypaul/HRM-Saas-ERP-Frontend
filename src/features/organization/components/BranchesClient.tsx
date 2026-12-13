"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, GitBranch, Plus, Trash2 } from "lucide-react";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import { useBranches, useCreateBranch, useDeleteBranch } from "../hooks/useOrganization";
import { BranchType } from "../types/organization.types";

export function BranchesClient() {
  const { data: branches = [], isLoading } = useBranches();
  const createBranch = useCreateBranch();
  const deleteBranch = useDeleteBranch();

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [branchType, setBranchType] = useState<BranchType>("REGIONAL");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [isHeadquarters, setIsHeadquarters] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createBranch.mutateAsync({ code, name, branchType, city, country, isHeadquarters });
      setCode("");
      setName("");
      setCity("");
      setCountry("");
      setIsHeadquarters(false);
    } catch (err: any) {
      setError(err.message || "Failed to create branch");
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/organization" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Organization</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <GitBranch className="w-6 h-6 text-primary" />
          <span>Branch Management</span>
        </h1>
      </div>

      <form onSubmit={handleCreate} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Add New Branch</h2>
        {error && <div className="p-3 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. HQ-US)" value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="BR" onGenerate={setCode} title="Auto-generate Branch Code" />
          </div>
          <input required placeholder="Branch Name" value={name} onChange={(e) => setName(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <select value={branchType} onChange={(e) => setBranchType(e.target.value as BranchType)} className="p-2.5 rounded-xl border bg-background">
            <option value="HEADQUARTERS">Headquarters</option>
            <option value="REGIONAL">Regional</option>
            <option value="SATELLITE">Satellite</option>
            <option value="WAREHOUSE">Warehouse</option>
          </select>
          <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <input placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <label className="flex items-center gap-2 px-2">
            <input type="checkbox" checked={isHeadquarters} onChange={(e) => setIsHeadquarters(e.target.checked)} />
            <span className="font-semibold">Headquarters</span>
          </label>
        </div>
        <button type="submit" disabled={createBranch.isPending} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{createBranch.isPending ? "Creating..." : "Create Branch"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card overflow-x-auto shadow-sm">
        {isLoading ? (
          <div className="p-6 text-xs text-muted-foreground">Loading branches...</div>
        ) : (
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
              <tr>
                <th className="p-3.5">Branch</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">Location</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {branches.map((b) => (
                <tr key={b.id} className="hover:bg-muted/30">
                  <td className="p-3.5">
                    <span className="font-bold text-foreground">{b.name}</span>
                    <span className="ml-2 font-mono text-[11px] text-muted-foreground">({b.code})</span>
                    {b.isHeadquarters && <span className="ml-2 px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold">HQ</span>}
                  </td>
                  <td className="p-3.5">{b.branchType}</td>
                  <td className="p-3.5 text-muted-foreground">{[b.city, b.country].filter(Boolean).join(", ") || "—"}</td>
                  <td className="p-3.5 text-right">
                    <button type="button" onClick={() => deleteBranch.mutate(b.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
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
