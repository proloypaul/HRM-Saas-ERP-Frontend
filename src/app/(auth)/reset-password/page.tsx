"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { authApi } from "@/features/auth/api/authApi";

const resetSchema = z.object({
  token: z.string().min(1, "Token is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type ResetFormData = z.infer<typeof resetSchema>;

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get("token") || "";
  const router = useRouter();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      token: tokenParam,
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetFormData) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await authApi.resetPassword({
        token: data.token,
        newPassword: data.newPassword,
      });
      setSuccess(true);
      setTimeout(() => router.push("/login"), 2500);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to reset password. The link may have expired.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card p-8 border rounded-xl shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Set new password</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Choose a secure password for your account
        </p>
      </div>

      {success ? (
        <div className="text-center space-y-3">
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-md">
            Password has been reset successfully! Redirecting to login...
          </div>
          <Link href="/login" className="text-sm text-primary hover:underline font-medium">
            Click here if not redirected
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-md">
              {errorMessage}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Reset Token</label>
            <input
              {...register("token")}
              placeholder="Paste token or use link from email"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background font-mono"
            />
            {errors.token && (
              <p className="text-xs text-rose-500 mt-1">{errors.token.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">New Password</label>
            <input
              {...register("newPassword")}
              type="password"
              placeholder="••••••••"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
            {errors.newPassword && (
              <p className="text-xs text-rose-500 mt-1">{errors.newPassword.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <input
              {...register("confirmPassword")}
              type="password"
              placeholder="••••••••"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-rose-500 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition"
          >
            {isSubmitting ? "Resetting password..." : "Reset password"}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
