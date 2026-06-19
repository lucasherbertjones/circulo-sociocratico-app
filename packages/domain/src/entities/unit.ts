import { z } from "zod";

export interface Unit {
  id: string;
  organizationId: string;
  parentId: string | null;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const createUnitSchema = z.object({
  organizationId: z.string().cuid(),
  parentId: z.string().cuid().nullable().default(null),
  name: z.string().min(1, "Nome é obrigatório").max(200),
  description: z.string().max(2000).nullable().default(null),
});

export type CreateUnitInput = z.infer<typeof createUnitSchema>;

export function createUnit(input: CreateUnitInput): Unit {
  const data = createUnitSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
