"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { employeeApi } from "../../api/employeeApi";
import { EmployeeAddress } from "../../types/employee.types";
import { useToast } from "@/components/ui/toast";

export function EmployeeAddressesSection({ employeeId, items }: { employeeId: string; items: EmployeeAddress[] }) {
  const [showForm, setShowForm] = useState(false);
  const qc = useQueryClient();
  const { showToast } = useToast();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<Partial<EmployeeAddress>>({
    defaultValues: { addressType: "PRESENT", isPrimary: false },
  });

  const onSubmit = async (values: Partial<EmployeeAddress>) => {
    await employeeApi.addAddress(employeeId, values);
    reset({ addressType: "PRESENT", isPrimary: false });
    setShowForm(false);
    showToast("Address added", "success");
    qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] });
  };

  return (
    <div className="bg-card border rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm">Addresses ({items.length})</h3>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
          <Plus className="w-3.5 h-3.5" />
          <span>{showForm ? "Cancel" : "Add"}</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 p-2.5 rounded-xl bg-muted/40 border">
          <select {...register("addressType")} className="w-full p-2 rounded-lg border bg-background">
            <option value="PRESENT">Present Address</option>
            <option value="PERMANENT">Permanent Address</option>
            <option value="MAILING">Mailing Address</option>
          </select>
          <input required placeholder="Address Line 1 *" {...register("addressLine1", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <input placeholder="Address Line 2 (Apt, Suite)" {...register("addressLine2")} className="w-full p-2 rounded-lg border bg-background" />
          <div className="grid grid-cols-2 gap-2">
            <input required placeholder="City *" {...register("city", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
            <input placeholder="State / Division" {...register("state")} className="w-full p-2 rounded-lg border bg-background" />
            <input required placeholder="Country *" {...register("country", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
            <input placeholder="Postal Code" {...register("postalCode")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" {...register("isPrimary")} />
            <span>Primary Address</span>
          </label>
          <button type="submit" disabled={isSubmitting} className="w-full py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold">
            {isSubmitting ? "Saving..." : "Save Address"}
          </button>
        </form>
      )}
      {items.length === 0 ? <p className="text-muted-foreground">None recorded</p> : items.map((addr) => (
        <div key={addr.id} className="p-2.5 rounded-lg bg-muted/30 flex items-center justify-between gap-2">
          <div>
            <div className="font-semibold">
              {addr.addressType} {addr.isPrimary ? "(Primary)" : ""} — {addr.addressLine1}
            </div>
            <div className="text-muted-foreground">
              {[addr.addressLine2, addr.city, addr.state, addr.postalCode, addr.country].filter(Boolean).join(", ")}
            </div>
          </div>
          <button type="button" onClick={async () => { await employeeApi.deleteAddress(employeeId, addr.id); showToast("Address removed", "warning"); qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] }); }} className="p-1 text-rose-600 hover:bg-rose-50 rounded">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
