import { z } from "zod";
import {
  tensionStatusSchema,
  type TensionStatus,
} from "../enums/tension-status.js";
import {
  tensionSeveritySchema,
  type TensionSeverity,
} from "../enums/tension-severity.js";

export interface Tension {
  id: string;
  organizationId: string;
  unitId: string | null;
  authorId: string;
  title: string;
  description: string | null;
  status: TensionStatus;
  severity: TensionSeverity;
  createdAt: Date;
  updatedAt: Date;
}

export const createTensionSchema = z.object({
  organizationId: z.string().cuid(),
  unitId: z.string().cuid().nullable().default(null),
  authorId: z.string().cuid(),
  title: z.string().min(1, "Título é obrigatório").max(300),
  description: z.string().max(5000).nullable().default(null),
  status: tensionStatusSchema.default("ABERTA"),
  severity: tensionSeveritySchema.default("MEDIA"),
});

export type CreateTensionInput = z.infer<typeof createTensionSchema>;

export function createTension(input: CreateTensionInput): Tension {
  const data = createTensionSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
