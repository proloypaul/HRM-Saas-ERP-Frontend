"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi } from "@/features/auth/api/authApi";
import { useAuthStore } from "@/features/auth/store/useAuthStore";

const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  companySlug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  phone: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const slugManuallyEdited = useRef(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      companyName: "",
      companySlug: "",
      phone: "",
    },
  });

  const companyName = watch("companyName");
  const companySlug = watch("companySlug");

  useEffect(() => {
    if (!slugManuallyEdited.current) {
      setValue("companySlug", generateSlug(companyName || ""), {
        shouldValidate: true,
      });
    }
  }, [companyName, setValue]);

  const onSubmit = async (data: RegisterFormData) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      const authResponse = await authApi.register(data);
      setAuth(authResponse, "register");
      router.push("/dashboard");
    } catch (err: any) {
      setErrorMessage(err.message || "Registration failed. Please check inputs.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card p-8 border rounded-xl shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Create your company workspace</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Get started with enterprise multi-tenant HRM ERP
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-md">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">First Name</label>
            <input
              {...register("firstName")}
              placeholder="John"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
            {errors.firstName && (
              <p className="text-xs text-rose-500 mt-1">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Last Name</label>
            <input
              {...register("lastName")}
              placeholder="Doe"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
            {errors.lastName && (
              <p className="text-xs text-rose-500 mt-1">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Work Email</label>
          <input
            {...register("email")}
            type="email"
            placeholder="admin@company.com"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background"
          />
          {errors.email && (
            <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            {...register("password")}
            type="password"
            placeholder="At least 8 characters"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background"
          />
          {errors.password && (
            <p className="text-xs text-rose-500 mt-1">{errors.password.message}</p>
          )}
        </div>

        <div className="pt-2 border-t">
          <label className="block text-sm font-medium mb-1">Company Name</label>
          <input
            {...register("companyName")}
            placeholder="Acme Corporation"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background"
          />
          {errors.companyName && (
            <p className="text-xs text-rose-500 mt-1">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Workspace Subdomain / Slug</label>
          <input
            {...register("companySlug", {
              onChange: () => {
                slugManuallyEdited.current = true;
              },
            })}
            placeholder="acme-corporation"
            className="w-full px-3 py-2 border rounded-md text-sm bg-background font-mono"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Resolves locally to:{" "}
            <span className="font-mono text-primary font-medium">
              {companySlug ? `${companySlug.toLowerCase()}.localhost:9080` : "workspace.localhost:9080"}
            </span>
          </p>
          {errors.companySlug && (
            <p className="text-xs text-rose-500 mt-1">{errors.companySlug.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition"
        >
          {isSubmitting ? "Creating workspace..." : "Create workspace"}
        </button>
      </form>

      <div className="text-center mt-6 pt-4 border-t text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
