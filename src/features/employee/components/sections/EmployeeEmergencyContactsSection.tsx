"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { employeeApi } from "../../api/employeeApi";
import { EmployeeEmergencyContact } from "../../types/employee.types";
import { useToast } from "@/components/ui/toast";

export function EmployeeEmergencyContactsSection({ employeeId, items }: { employeeId: string; items: EmployeeEmergencyContact[] }) {
  const [showForm, setShowForm] = useState(false);
  const qc = useQueryClient();
  const { showToast } = useToast();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<Partial<EmployeeEmergencyContact>>({
    defaultValues: { isPrimary: false },
  });

  const onSubmit = async (values: Partial<EmployeeEmergencyContact>) => {
    await employeeApi.addEmergencyContact(employeeId, values);
    reset({ isPrimary: false });
    setShowForm(false);
    showToast("Emergency contact added", "success");
    qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] });
  };

  return (
    <div className="bg-card border rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm">Emergency Contacts ({items.length})</h3>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
          <Plus className="w-3.5 h-3.5" />
          <span>{showForm ? "Cancel" : "Add"}</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 p-2.5 rounded-xl bg-muted/40 border">
          <input required placeholder="Full Name *" {...register("name", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <input required placeholder="Relationship (e.g. Spouse) *" {...register("relationship", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <div className="grid grid-cols-2 gap-2">
            <input required placeholder="Phone *" {...register("phone", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
            <input placeholder="Alternate Phone" {...register("alternatePhone")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <input type="email" placeholder="Email" {...register("email")} className="w-full p-2 rounded-lg border bg-background" />
          <input placeholder="Address" {...register("address")} className="w-full p-2 rounded-lg border bg-background" />
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" {...register("isPrimary")} />
            <span>Primary Emergency Contact</span>
          </label>
          <button type="submit" disabled={isSubmitting} className="w-full py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold">
            {isSubmitting ? "Saving..." : "Save Contact"}
          </button>
        </form>
      )}
      {items.length === 0 ? <p className="text-muted-foreground">None recorded</p> : items.map((ec) => (
        <div key={ec.id} className="p-2.5 rounded-lg bg-muted/30 flex items-center justify-between gap-2">
          <div>
            <div className="font-semibold">{ec.name} ({ec.relationship}) {ec.isPrimary ? "• Primary" : ""}</div>
            <div className="text-muted-foreground">{ec.phone}{ec.alternatePhone ? ` / ${ec.alternatePhone}` : ""}</div>
            {ec.email && <div className="text-muted-foreground">{ec.email}</div>}
          </div>
          <button type="button" onClick={async () => { await employeeApi.deleteEmergencyContact(employeeId, ec.id); showToast("Emergency contact removed", "warning"); qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] }); }} className="p-1 text-rose-600 hover:bg-rose-50 rounded">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
