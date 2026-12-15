"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award, Plus, Trash2 } from "lucide-react";
import { AutoCodeButton } from "@/components/ui/AutoCodeButton";
import {
  useCreateDesignation,
  useDeleteDesignation,
  useDesignations,
} from "../hooks/useOrganization";

export function DesignationsClient() {
  const { data: designations = [], isLoading } = useDesignations();
  const createDes = useCreateDesignation();
  const deleteDes = useDeleteDesignation();

  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState(1);
  const [gradeBand, setGradeBand] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createDes.mutateAsync({ code, title, level, gradeBand: gradeBand || undefined });
      setCode("");
      setTitle("");
      setLevel(1);
      setGradeBand("");
    } catch (err: any) {
      setError(err.message || "Failed to create designation");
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
          <Award className="w-6 h-6 text-primary" />
          <span>Designations & Grades</span>
        </h1>
      </div>

      <form onSubmit={handleCreate} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Add Designation</h2>
        {error && <div className="p-3 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="flex gap-1.5">
            <input required placeholder="Code (e.g. SR-ENG)" value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background font-mono uppercase" />
            <AutoCodeButton prefix="DESG" onGenerate={setCode} title="Auto-generate Designation Code" />
          </div>
          <input required placeholder="Title (e.g. Senior Engineer)" value={title} onChange={(e) => setTitle(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <input type="number" min={1} max={20} placeholder="Level (1-20)" value={level} onChange={(e) => setLevel(Number(e.target.value))} className="p-2.5 rounded-xl border bg-background" />
          <input placeholder="Grade Band (e.g. L4)" value={gradeBand} onChange={(e) => setGradeBand(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
        </div>
        <button type="submit" disabled={createDes.isPending} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4" />
          <span>{createDes.isPending ? "Creating..." : "Create Designation"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card overflow-x-auto shadow-sm">
        {isLoading ? (
          <div className="p-6 text-xs text-muted-foreground">Loading designations...</div>
        ) : (
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
              <tr>
                <th className="p-3.5">Designation</th>
                <th className="p-3.5">Level</th>
                <th className="p-3.5">Grade Band</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {designations.map((d) => (
                <tr key={d.id} className="hover:bg-muted/30">
                  <td className="p-3.5">
                    <span className="font-bold text-foreground">{d.title}</span>
                    <span className="ml-2 font-mono text-[11px] text-muted-foreground">({d.code})</span>
                  </td>
                  <td className="p-3.5 font-semibold">Level {d.level}</td>
                  <td className="p-3.5 font-mono text-muted-foreground">{d.gradeBand || "—"}</td>
                  <td className="p-3.5 text-right">
                    <button type="button" onClick={() => deleteDes.mutate(d.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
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
