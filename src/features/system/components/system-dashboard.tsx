"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { echoFormSchema, EchoFormInput } from "../types";
import { useSystemStatus, useSendEcho } from "../hooks/use-system";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Activity, CheckCircle2, Server, Terminal, ShieldAlert } from "lucide-react";

export function SystemDashboard() {
  const { data: status, isLoading, error, refetch } = useSystemStatus();
  const echoMutation = useSendEcho();
  const [echoResponse, setEchoResponse] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EchoFormInput>({
    resolver: zodResolver(echoFormSchema),
    defaultValues: {
      message: "HRM SaaS Connectivity Test",
    },
  });

  const onSubmit = (values: EchoFormInput) => {
    setEchoResponse(null);
    echoMutation.mutate(values, {
      onSuccess: (data) => {
        setEchoResponse(data);
        reset();
      },
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Backend Status Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="space-y-1">
            <CardTitle className="text-xl flex items-center gap-2">
              <Server className="h-5 w-5 text-primary" />
              Backend Connectivity
            </CardTitle>
            <CardDescription>
              Real-time health and runtime verification
            </CardDescription>
          </div>
          {status?.status === "HEALTHY" ? (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> Online
            </Badge>
          ) : (
            <Badge variant="destructive" className="gap-1">
              <Activity className="h-3.5 w-3.5" /> Checking
            </Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Activity className="h-4 w-4 animate-spin" /> Querying Spring Boot API...
            </div>
          )}

          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-md flex items-start gap-2">
              <ShieldAlert className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Backend Unreachable</p>
                <p className="text-xs mt-1">Make sure backend is running on port 8080.</p>
              </div>
            </div>
          )}

          {status && (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border p-3">
                <span className="text-xs text-muted-foreground block">Service</span>
                <span className="font-semibold">{status.serviceName}</span>
              </div>
              <div className="rounded-lg border p-3">
                <span className="text-xs text-muted-foreground block">Environment</span>
                <span className="font-semibold uppercase">{status.environment}</span>
              </div>
              <div className="rounded-lg border p-3">
                <span className="text-xs text-muted-foreground block">Version</span>
                <span className="font-semibold">{status.version}</span>
              </div>
              <div className="rounded-lg border p-3">
                <span className="text-xs text-muted-foreground block">Server Time</span>
                <span className="text-xs font-mono">
                  {new Date(status.serverTime).toLocaleTimeString()}
                </span>
              </div>
            </div>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isLoading}
            className="w-full"
          >
            Refresh Status
          </Button>
        </CardContent>
      </Card>

      {/* Integration Test Form Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" />
            API & Validation Test
          </CardTitle>
          <CardDescription>
            Validates React Hook Form, Zod schema and Spring Boot DTO echo
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div className="space-y-1">
              <Input
                {...register("message")}
                placeholder="Enter test message (min 2 chars)"
                disabled={echoMutation.isPending}
              />
              {errors.message && (
                <p className="text-xs text-destructive">{errors.message.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={echoMutation.isPending}
            >
              {echoMutation.isPending ? "Submitting..." : "Send Test Echo"}
            </Button>
          </form>

          {echoMutation.error && (
            <p className="text-xs text-destructive">
              Echo Failed: {(echoMutation.error as any).message}
            </p>
          )}

          {echoResponse && (
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
              <span className="font-semibold block mb-1">Server Response:</span>
              <p className="font-mono">{echoResponse}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
