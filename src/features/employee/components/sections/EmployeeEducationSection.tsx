"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { employeeApi } from "../../api/employeeApi";
import { EmployeeEducation } from "../../types/employee.types";
import { useToast } from "@/components/ui/toast";

export function EmployeeEducationSection({ employeeId, items }: { employeeId: string; items: EmployeeEducation[] }) {
  const [showForm, setShowForm] = useState(false);
  const qc = useQueryClient();
  const { showToast } = useToast();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<Partial<EmployeeEducation>>({
    defaultValues: { isHighest: false },
  });

  const onSubmit = async (values: Partial<EmployeeEducation>) => {
    await employeeApi.addEducation(employeeId, values);
    reset({ isHighest: false });
    setShowForm(false);
    showToast("Education added", "success");
    qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] });
  };

  return (
    <div className="bg-card border rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm">Education ({items.length})</h3>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
          <Plus className="w-3.5 h-3.5" />
          <span>{showForm ? "Cancel" : "Add"}</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 p-2.5 rounded-xl bg-muted/40 border">
          <input required placeholder="Degree (e.g. B.Sc. CS) *" {...register("degree", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <input required placeholder="Institution Name *" {...register("institutionName", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <div className="grid grid-cols-2 gap-2">
            <input placeholder="Field of Study" {...register("fieldOfStudy")} className="w-full p-2 rounded-lg border bg-background" />
            <input placeholder="Grade / GPA" {...register("gradeOrGpa")} className="w-full p-2 rounded-lg border bg-background" />
            <input type="date" title="Start Date" {...register("startDate")} className="w-full p-2 rounded-lg border bg-background" />
            <input type="date" title="End Date" {...register("endDate")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" {...register("isHighest")} />
            <span>Highest Qualification</span>
          </label>
          <button type="submit" disabled={isSubmitting} className="w-full py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold">
            {isSubmitting ? "Saving..." : "Save Education"}
          </button>
        </form>
      )}
      {items.length === 0 ? <p className="text-muted-foreground">None recorded</p> : items.map((ed) => (
        <div key={ed.id} className="p-2.5 rounded-lg bg-muted/30 flex items-center justify-between gap-2">
          <div>
            <div className="font-semibold">{ed.degree} {ed.isHighest ? "(Highest)" : ""}</div>
            <div className="text-muted-foreground">{ed.institutionName}{ed.fieldOfStudy ? ` • ${ed.fieldOfStudy}` : ""}</div>
            {(ed.gradeOrGpa || ed.endDate) && <div className="text-muted-foreground">{[ed.gradeOrGpa, ed.endDate].filter(Boolean).join(" • ")}</div>}
          </div>
          <button type="button" onClick={async () => { await employeeApi.deleteEducation(employeeId, ed.id); showToast("Education removed", "warning"); qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] }); }} className="p-1 text-rose-600 hover:bg-rose-50 rounded">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
