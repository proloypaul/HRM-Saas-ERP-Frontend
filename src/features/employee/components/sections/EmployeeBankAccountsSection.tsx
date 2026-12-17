"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { employeeApi } from "../../api/employeeApi";
import { EmployeeBankAccount } from "../../types/employee.types";
import { useToast } from "@/components/ui/toast";

export function EmployeeBankAccountsSection({ employeeId, items }: { employeeId: string; items: EmployeeBankAccount[] }) {
  const [showForm, setShowForm] = useState(false);
  const qc = useQueryClient();
  const { showToast } = useToast();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<Partial<EmployeeBankAccount>>({
    defaultValues: { isPrimary: false },
  });

  const onSubmit = async (values: Partial<EmployeeBankAccount>) => {
    await employeeApi.addBankAccount(employeeId, values);
    reset({ isPrimary: false });
    setShowForm(false);
    showToast("Bank account added", "success");
    qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] });
  };

  return (
    <div className="bg-card border rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm">Bank Accounts ({items.length})</h3>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
          <Plus className="w-3.5 h-3.5" />
          <span>{showForm ? "Cancel" : "Add"}</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 p-2.5 rounded-xl bg-muted/40 border">
          <input required placeholder="Bank Name *" {...register("bankName", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <input placeholder="Branch Name" {...register("branchName")} className="w-full p-2 rounded-lg border bg-background" />
          <input required placeholder="Account Holder Name *" {...register("accountHolderName", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
          <div className="grid grid-cols-2 gap-2">
            <input required placeholder="Account Number *" {...register("accountNumber", { required: true })} className="w-full p-2 rounded-lg border bg-background" />
            <input placeholder="Routing / SWIFT" {...register("routingNumber")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" {...register("isPrimary")} />
            <span>Primary Bank Account</span>
          </label>
          <button type="submit" disabled={isSubmitting} className="w-full py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold">
            {isSubmitting ? "Saving..." : "Save Bank Account"}
          </button>
        </form>
      )}
      {items.length === 0 ? <p className="text-muted-foreground">None recorded</p> : items.map((ba) => (
        <div key={ba.id} className="p-2.5 rounded-lg bg-muted/30">
          <div className="font-semibold">{ba.bankName} {ba.isPrimary ? "(Primary)" : ""}</div>
          <div className="text-muted-foreground">{ba.accountHolderName} • {ba.accountNumber}</div>
        </div>
      ))}
    </div>
  );
}
