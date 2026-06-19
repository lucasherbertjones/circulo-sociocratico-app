import { z } from "zod";
import { personTypeSchema, type PersonType } from "../enums/person-type.js";
import { personScopeSchema, type PersonScope } from "../enums/person-scope.js";

export interface Person {
  id: string;
  organizationId: string;
  type: PersonType;
  scope: PersonScope;
  name: string;
  email: string | null;
  phone: string | null;
  bio: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export const createPersonSchema = z.object({
  organizationId: z.string().cuid(),
  type: personTypeSchema,
  scope: personScopeSchema,
  name: z.string().min(1, "Nome é obrigatório").max(300),
  email: z.string().email().max(255).nullable().default(null),
  phone: z.string().max(30).nullable().default(null),
  bio: z.string().max(2000).nullable().default(null),
});

export type CreatePersonInput = z.infer<typeof createPersonSchema>;

export function createPerson(input: CreatePersonInput): Person {
  const data = createPersonSchema.parse(input);
  return {
    ...data,
    id: "", // preenchido pelo banco
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
