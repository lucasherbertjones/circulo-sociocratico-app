import { z } from "zod";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

export const organizationSchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1, "Nome é obrigatório").max(200),
  slug: z
    .string()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9-]+$/, "Slug deve conter apenas letras minúsculas, números e hífens"),
});

export type CreateOrganizationInput = z.infer<typeof organizationSchema>;

export function createOrganization(input: CreateOrganizationInput): Organization {
  const data = organizationSchema.parse(input);
  return {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
