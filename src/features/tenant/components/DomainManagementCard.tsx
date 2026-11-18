"use client";

import React, { useState } from "react";
import { TenantDomain } from "../types";
import { useRegisterDomain, useVerifyDomain } from "../hooks/useTenants";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerDomainSchema, RegisterDomainFormData } from "../schemas/tenantSchema";

interface DomainManagementCardProps {
  tenantId: string;
  domains: TenantDomain[];
}

export const DomainManagementCard: React.FC<DomainManagementCardProps> = ({
  tenantId,
  domains,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const registerDomainMutation = useRegisterDomain(tenantId);
  const verifyDomainMutation = useVerifyDomain(tenantId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterDomainFormData>({
    resolver: zodResolver(registerDomainSchema),
    defaultValues: {
      domain: "",
      domainType: "CUSTOM",
      primary: false,
    },
  });

  const onSubmit = (data: RegisterDomainFormData) => {
    registerDomainMutation.mutate(data, {
      onSuccess: () => {
        reset();
        setShowAddForm(false);
      },
    });
  };

  return (
    <div className="bg-card border rounded-lg p-6 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">Domains & Routing</h3>
          <p className="text-xs text-muted-foreground">
            Manage subdomains and custom enterprise vanity domains for this tenant
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 py-1.5 text-xs font-medium border rounded bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {showAddForm ? "Cancel" : "+ Add Domain"}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded bg-muted/30 space-y-3">
          <h4 className="text-sm font-medium">Register Domain</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <input
                {...register("domain")}
                placeholder="e.g. hr.acme.com or acme.localhost"
                className="w-full px-3 py-2 border rounded text-xs bg-background"
              />
              {errors.domain && <p className="text-[11px] text-rose-500 mt-1">{errors.domain.message}</p>}
            </div>
            <div>
              <select
                {...register("domainType")}
                className="w-full px-3 py-2 border rounded text-xs bg-background"
              >
                <option value="CUSTOM">Custom Domain</option>
                <option value="SUBDOMAIN">Subdomain</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input type="checkbox" {...register("primary")} className="rounded" />
              Make this primary canonical domain
            </label>
            <button
              type="submit"
              disabled={registerDomainMutation.isPending}
              className="px-3 py-1.5 bg-primary text-primary-foreground text-xs rounded hover:bg-primary/90 disabled:opacity-50"
            >
              {registerDomainMutation.isPending ? "Adding..." : "Save Domain"}
            </button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border border rounded-md overflow-hidden">
        {domains?.map((d) => (
          <div key={d.id} className="p-3 flex items-center justify-between text-sm hover:bg-muted/20">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-medium">{d.domain}</span>
                <span className="text-[10px] px-2 py-0.5 border rounded bg-muted">
                  {d.domainType}
                </span>
                {d.primary && (
                  <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary font-medium rounded">
                    Primary
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Status:{" "}
                <span className={d.verified ? "text-emerald-600 font-medium" : "text-amber-600 font-medium"}>
                  {d.verified ? "Verified" : "Pending Verification"}
                </span>
                {d.verificationToken && !d.verified && (
                  <span className="ml-2 font-mono text-[10px] bg-muted px-1.5 py-0.5 rounded">
                    TXT: {d.verificationToken}
                  </span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {!d.verified && (
                <button
                  disabled={verifyDomainMutation.isPending}
                  onClick={() => verifyDomainMutation.mutate(d.id)}
                  className="px-2.5 py-1 text-xs border border-amber-300 text-amber-700 bg-amber-50 rounded hover:bg-amber-100 disabled:opacity-50"
                >
                  Verify Ownership
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
