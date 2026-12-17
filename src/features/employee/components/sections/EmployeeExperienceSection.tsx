"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { employeeApi } from "../../api/employeeApi";
import { EmployeeExperience } from "../../types/employee.types";
import { useToast } from "@/components/ui/toast";

export function EmployeeExperienceSection({ employeeId, items }: { employeeId: string; items: EmployeeExperience[] }) {
  const [showForm, setShowForm] = useState(false);
  const qc = useQueryClient();
  const { showToast } = useToast();
  const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm<Partial<EmployeeExperience>>({
    defaultValues: { isCurrent: false },
  });
  const isCurrent = watch("isCurrent");

  const onSubmit = async (values: Partial<EmployeeExperience>) => {
    await employeeApi.addExperience(employeeId, {
      ...values,
      endDate: values.isCurrent ? undefined : values.endDate,
    });
    reset({ isCurrent: false });
    setShowForm(false);
    showToast("Experience added", "success");
    qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] });
  };

  return (
    <div className="bg-card border rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm">Experience ({items.length})</h3>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
          <Plus className="w-3.5 h-3.5" />
          <span>{showForm ? "Cancel" : "Add"}</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 p-2.5 rounded-xl bg-muted/40 border">
          <input required placeholder="Job Title *" {...register("jobTitle", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <input required placeholder="Company Name *" {...register("companyName", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" title="Start Date" {...register("startDate")} className="w-full p-2 rounded-lg border bg-background" />
            <input type="date" title="End Date" disabled={Boolean(isCurrent)} {...register("endDate")} className="w-full p-2 rounded-lg border bg-background disabled:opacity-50" />
          </div>
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" {...register("isCurrent")} />
            <span>Currently Working Here</span>
          </label>
          <textarea placeholder="Key Responsibilities" rows={2} {...register("description")} className="w-full p-2 rounded-lg border bg-background" />
          <button type="submit" disabled={isSubmitting} className="w-full py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold">
            {isSubmitting ? "Saving..." : "Save Experience"}
          </button>
        </form>
      )}
      {items.length === 0 ? <p className="text-muted-foreground">None recorded</p> : items.map((ex) => (
        <div key={ex.id} className="p-2.5 rounded-lg bg-muted/30 flex items-center justify-between gap-2">
          <div>
            <div className="font-semibold">{ex.jobTitle}</div>
            <div className="text-muted-foreground">{ex.companyName} {ex.isCurrent ? "• Current" : ""}</div>
            {ex.description && <div className="text-muted-foreground mt-0.5">{ex.description}</div>}
          </div>
          <button type="button" onClick={async () => { await employeeApi.deleteExperience(employeeId, ex.id); showToast("Experience removed", "warning"); qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] }); }} className="p-1 text-rose-600 hover:bg-rose-50 rounded">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
