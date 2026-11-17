import { apiClient } from "@/lib/api/client";
import { ApiResponse } from "@/lib/api/types";
import { SystemStatus, EchoFormInput } from "../types";

export const systemApi = {
  getStatus: async (): Promise<SystemStatus> => {
    const response = await apiClient.get<ApiResponse<SystemStatus>>(
      "/system/status"
    );
    return response.data.data;
  },

  sendEcho: async (data: EchoFormInput): Promise<string> => {
    const response = await apiClient.post<ApiResponse<string>>(
      "/system/echo",
      data
    );
    return response.data.data;
  },
};
