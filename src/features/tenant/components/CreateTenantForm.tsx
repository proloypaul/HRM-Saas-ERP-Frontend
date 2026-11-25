"use client";

import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTenantSchema, CreateTenantFormData } from "../schemas/tenantSchema";
import { useCreateTenant } from "../hooks/useTenants";
import { useRouter } from "next/navigation";

/** Converts a company name string to a URL-safe slug */
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const CreateTenantForm: React.FC = () => {
  const router = useRouter();
  const createTenantMutation = useCreateTenant();

  /**
   * Tracks whether the user has manually edited the slug field.
   * We use a ref (not state) so toggling it does NOT trigger a re-render.
   */
  const slugManuallyEdited = useRef(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateTenantFormData>({
    resolver: zodResolver(createTenantSchema),
    defaultValues: {
      name: "",
      slug: "",
      legalName: "",
      companyEmail: "",
      phone: "",
      timezone: "Asia/Dhaka",
      currency: "BDT",
    },
  });

  const name = watch("name");
  const slug = watch("slug");

  /**
   * Auto-generate slug whenever the company name changes,
   * but only while the user has not manually edited the slug field.
   */
  useEffect(() => {
    if (!slugManuallyEdited.current) {
      setValue("slug", generateSlug(name), { shouldValidate: true });
    }
  }, [name, setValue]);

  /** Mark slug as manually edited so auto-generation stops. */
  const handleSlugChange = () => {
    slugManuallyEdited.current = true;
  };

  /** Reset to auto-generated slug based on the current company name. */
  const handleResetSlug = () => {
    slugManuallyEdited.current = false;
    setValue("slug", generateSlug(name), { shouldValidate: true });
  };

  const onSubmit = (data: CreateTenantFormData) => {
    createTenantMutation.mutate(data, {
      onSuccess: (createdTenant) => {
        router.push(`/platform-admin/tenants/${createdTenant.id}`);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl bg-card p-6 border rounded-lg shadow-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Company Name *</label>
          <input
            {...register("name")}
            placeholder="Acme Corporation"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background"
          />
          {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tenant Slug *</label>
          <input
            {...register("slug", {
              onChange: handleSlugChange,
            })}
            placeholder="acme-corporation"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background font-mono"
          />
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-muted-foreground">
              Resolves locally to:{" "}
              <span className="font-mono text-primary font-medium">
                {slug ? `${slug.toLowerCase()}.localhost:9080` : "your-slug.localhost:9080"}
              </span>
            </p>
            {slugManuallyEdited.current && name && (
              <button
                type="button"
                onClick={handleResetSlug}
                className="text-xs text-primary underline underline-offset-2 hover:text-primary/80 ml-2 shrink-0"
              >
                ↺ Reset to auto-generated
              </button>
            )}
          </div>
          {errors.slug && <p className="text-xs text-rose-500 mt-1">{errors.slug.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Legal Company Name</label>
          <input
            {...register("legalName")}
            placeholder="Acme Global Inc."
            className="w-full px-3 py-2 border rounded-md text-sm bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Company Contact Email *</label>
          <input
            {...register("companyEmail")}
            type="email"
            placeholder="admin@acme.com"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background"
          />
          {errors.companyEmail && (
            <p className="text-xs text-rose-500 mt-1">{errors.companyEmail.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              {...register("phone")}
              placeholder="+88"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Currency</label>
            <input
              {...register("currency")}
              placeholder="BDT"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
          </div>
        </div>
      </div>

      {createTenantMutation.isError && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded">
          Failed to create tenant: {(createTenantMutation.error as any)?.message || "Internal error"}
        </div>
      )}

      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 border rounded text-sm hover:bg-muted"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={createTenantMutation.isPending}
          className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
        >
          {createTenantMutation.isPending ? "Registering..." : "Register Company"}
        </button>
      </div>
    </form>
  );
};
