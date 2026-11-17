import { z } from "zod";

export interface SystemStatus {
  serviceName: string;
  version: string;
  environment: string;
  status: string;
  serverTime: string;
}

export const echoFormSchema = z.object({
  message: z
    .string()
    .min(2, "Message must be at least 2 characters")
    .max(100, "Message cannot exceed 100 characters"),
});

export type EchoFormInput = z.infer<typeof echoFormSchema>;
