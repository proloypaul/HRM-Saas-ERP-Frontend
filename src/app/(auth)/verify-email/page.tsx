"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { authApi } from "@/features/auth/api/authApi";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get("token") || "";

  const [token, setToken] = useState(tokenParam);
  const [status, setStatus] = useState<"idle" | "verifying" | "success" | "error">(
    tokenParam ? "verifying" : "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const executeVerification = async (verifyToken: string) => {
    setStatus("verifying");
    setErrorMessage(null);
    try {
      await authApi.verifyEmail({ token: verifyToken });
      setStatus("success");
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to verify email. The token may be expired or invalid.");
    }
  };

  useEffect(() => {
    if (tokenParam) {
      executeVerification(tokenParam);
    }
  }, [tokenParam]);

  return (
    <div className="bg-card p-8 border rounded-xl shadow-sm text-center">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Email Verification</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Verify your work email to activate all HRM workspace permissions
        </p>
      </div>

      {status === "verifying" && (
        <div className="py-6 space-y-2">
          <div className="animate-spin inline-block w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
          <p className="text-sm text-muted-foreground">Verifying email address...</p>
        </div>
      )}

      {status === "success" && (
        <div className="space-y-4 py-4">
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-md">
            Your email has been verified successfully!
          </div>
          <Link
            href="/login"
            className="inline-block py-2 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition"
          >
            Proceed to login
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="space-y-4 py-4">
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-md">
            {errorMessage}
          </div>
          <div className="text-sm">
            <Link href="/login" className="text-primary hover:underline font-medium">
              Return to login
            </Link>
          </div>
        </div>
      )}

      {status === "idle" && (
        <div className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-medium mb-1">Verification Token</label>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste verification token"
              className="w-full px-3 py-2 border rounded-md text-sm bg-background font-mono"
            />
          </div>
          <button
            type="button"
            onClick={() => token && executeVerification(token)}
            disabled={!token}
            className="w-full py-2.5 px-4 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition"
          >
            Verify Email
          </button>
        </div>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="text-center p-8">Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
