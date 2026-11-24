"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { authApi } from "@/features/auth/api/authApi";

const forgotSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotFormData = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotFormData) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await authApi.forgotPassword(data);
      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to submit request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card p-8 border rounded-xl shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Forgot password</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Enter your email and we&apos;ll send you instructions to reset your password.
        </p>
      </div>

      {submitted ? (
        <div className="text-center space-y-4">
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-md">
            If your email is registered, password reset instructions have been generated.
          </div>
          <Link
            href="/login"
            className="inline-block py-2 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition"
          >
            Back to login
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
            <label className="block text-sm font-medium mb-1">Work Email</label>
            <input
              {...register("email")}
              type="email"
              placeholder="you@company.com"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background"
            />
            {errors.email && (
              <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition"
          >
            {isSubmitting ? "Sending..." : "Send reset instructions"}
          </button>

          <div className="text-center pt-2">
            <Link href="/login" className="text-sm text-primary hover:underline">
              Back to login
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
