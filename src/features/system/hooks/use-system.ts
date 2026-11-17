import { useQuery, useMutation } from "@tanstack/react-query";
import { systemApi } from "../api/system.api";
import { EchoFormInput } from "../types";

export const systemKeys = {
  all: ["system"] as const,
  status: () => [...systemKeys.all, "status"] as const,
};

export function useSystemStatus() {
  return useQuery({
    queryKey: systemKeys.status(),
    queryFn: systemApi.getStatus,
  });
}

export function useSendEcho() {
  return useMutation({
    mutationFn: (data: EchoFormInput) => systemApi.sendEcho(data),
  });
}
