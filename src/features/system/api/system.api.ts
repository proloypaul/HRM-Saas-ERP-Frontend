import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { ApiResponse } from "@/lib/api/types";
import { SystemStatus, EchoFormInput } from "../types";

export const systemApi = {
  getStatus: async (): Promise<SystemStatus> => {
    const response = await apiClient.get<ApiResponse<SystemStatus>>(
      endpoints.v1.system.status()
    );
    return response.data.data;
  },

  sendEcho: async (data: EchoFormInput): Promise<string> => {
    const response = await apiClient.post<ApiResponse<string>>(
      endpoints.v1.system.echo(),
      data
    );
    return response.data.data;
  },
};
