"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ToastProvider, useToast } from "@/components/ui/toast";
import { ApiError } from "@/lib/api/types";

function QueryProviderWithToast({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();

  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => {
            const apiErr = error as unknown as ApiError;
            const status = apiErr?.status;
            const variant = status === 409 || status === 402 ? "warning" : "error";
            showToast(apiErr?.message || "Failed to load data", variant, status ? `Error ${status}` : "API Error");
          },
        }),
        mutationCache: new MutationCache({
          onError: (error) => {
            const apiErr = error as unknown as ApiError;
            const status = apiErr?.status;
            const variant = status === 409 || status === 402 ? "warning" : "error";
            showToast(apiErr?.message || "Action failed", variant, status ? `Warning (${status})` : "Request Failed");
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <QueryProviderWithToast>{children}</QueryProviderWithToast>
    </ToastProvider>
  );
}
