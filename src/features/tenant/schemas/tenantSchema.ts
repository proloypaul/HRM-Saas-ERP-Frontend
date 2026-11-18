import { z } from "zod";

export const createTenantSchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters").max(100),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(63)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must only contain lowercase alphanumeric characters and hyphens"),
  legalName: z.string().max(150).optional().or(z.literal("")),
  companyEmail: z.string().email("Please enter a valid company email").max(150),
  phone: z.string().max(30).optional().or(z.literal("")),
  timezone: z.string().default("UTC"),
  currency: z.string().default("USD"),
});

export type CreateTenantFormData = z.infer<typeof createTenantSchema>;

export const registerDomainSchema = z.object({
  domain: z
    .string()
    .min(3, "Domain name is required")
    .max(255)
    .regex(
      /^(?=.{1,253}$)(?!-)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*$/,
      "Please enter a valid domain or subdomain name (e.g. acme.localhost or hr.acme.com)"
    ),
  domainType: z.enum(["SUBDOMAIN", "CUSTOM"]),
  primary: z.boolean().default(false),
});

export type RegisterDomainFormData = z.infer<typeof registerDomainSchema>;
