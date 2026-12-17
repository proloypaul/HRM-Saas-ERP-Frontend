"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Eye, EyeOff } from "lucide-react";
import { authApi } from "@/features/auth/api/authApi";
import { useAuthStore } from "@/features/auth/store/useAuthStore";

const acceptInvitationSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: z
      .string()
      .min(8, "Confirm password must be at least 8 characters"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type AcceptInvitationFormValues = z.infer<typeof acceptInvitationSchema>;

function AcceptInvitationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const { setAuth } = useAuthStore();

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const detailsQuery = useQuery({
    queryKey: ["invitation-details", token],
    queryFn: () => authApi.getInvitationDetails(token),
    enabled: Boolean(token),
    retry: false,
    refetchOnWindowFocus: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AcceptInvitationFormValues>({
    resolver: zodResolver(acceptInvitationSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const acceptMutation = useMutation({
    mutationFn: (values: AcceptInvitationFormValues) =>
      authApi.acceptInvitation({
        token,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      }),
    onSuccess: (authData) => {
      setAuth(authData);
      router.push("/dashboard");
    },
  });

  if (!token) {
    return (
      <div className="bg-card p-8 border rounded-xl shadow-sm text-center space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Invalid Invitation</h2>
        <p className="text-sm text-muted-foreground">
          No invitation token was found in the link.
        </p>
        <Link href="/login" className="inline-block text-sm text-primary hover:underline font-medium">
          Return to login
        </Link>
      </div>
    );
  }

  if (detailsQuery.isPending) {
    return (
      <div className="bg-card p-8 border rounded-xl shadow-sm text-center py-10 space-y-2">
        <div className="animate-spin inline-block w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
        <p className="text-sm text-muted-foreground">Validating your invitation...</p>
      </div>
    );
  }

  if (detailsQuery.isError) {
    return (
      <div className="bg-card p-8 border rounded-xl shadow-sm text-center space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Invitation Expired or Invalid</h2>
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-md">
          {(detailsQuery.error as Error)?.message || "This invitation link is invalid or has already been used."}
        </div>
        <Link href="/login" className="inline-block text-sm text-primary hover:underline font-medium">
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-card p-8 border rounded-xl shadow-sm">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold tracking-tight">Accept Invitation</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome{detailsQuery.data?.fullName ? `, ${detailsQuery.data.fullName}` : ""}! Set your password to enter your workspace.
        </p>
      </div>

      {acceptMutation.isError && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-md">
          {(acceptMutation.error as Error)?.message || "Failed to accept invitation."}
        </div>
      )}

      <form onSubmit={handleSubmit((values) => acceptMutation.mutate(values))} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Verified Email</label>
          <input
            type="email"
            readOnly
            value={detailsQuery.data?.email || ""}
            className="w-full px-3 py-2 border rounded-md text-sm bg-muted text-muted-foreground cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">New Password</label>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              {...register("newPassword")}
              placeholder="Minimum 8 characters"
              className="w-full px-3 py-2 pr-10 border rounded-md text-sm bg-background"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword((prev) => !prev)}
              className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground"
            >
              {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.newPassword && (
            <p className="text-xs text-rose-600 mt-1">{errors.newPassword.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Confirm Password</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirmPassword")}
              placeholder="Re-enter your password"
              className="w-full px-3 py-2 pr-10 border rounded-md text-sm bg-background"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-rose-600 mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={acceptMutation.isPending}
          className="w-full py-2.5 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition"
        >
          {acceptMutation.isPending ? "Activating Account..." : "Set Password & Enter Workspace"}
        </button>
      </form>
    </div>
  );
}

export default function AcceptInvitationPage() {
  return (
    <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
      <AcceptInvitationContent />
    </Suspense>
  );
}
