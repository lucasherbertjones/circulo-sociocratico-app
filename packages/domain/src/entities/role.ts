import { z } from "zod";

export interface Role {
  id: string;
  organizationId: string;
  unitId: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const createRoleSchema = z.object({
  organizationId: z.string().cuid(),
  unitId: z.string().cuid(),
  name: z.string().min(1, "Nome do papel é obrigatório").max(200),
  description: z.string().max(2000).nullable().default(null),
});

export type CreateRoleInput = z.infer<typeof createRoleSchema>;

export function createRole(input: CreateRoleInput): Role {
  const data = createRoleSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
