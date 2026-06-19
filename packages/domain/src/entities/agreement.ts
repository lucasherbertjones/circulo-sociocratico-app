import { z } from "zod";
import {
  agreementStatusSchema,
  type AgreementStatus,
} from "../enums/agreement-status.js";

export interface Agreement {
  id: string;
  organizationId: string;
  unitId: string;
  proposalId: string;
  title: string;
  body: string;
  evaluationCriteria: string | null;
  status: AgreementStatus;
  reviewDate: Date | null;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export const createAgreementSchema = z.object({
  organizationId: z.string().cuid(),
  unitId: z.string().cuid(),
  proposalId: z.string().cuid(),
  title: z.string().min(1, "Título é obrigatório").max(300),
  body: z.string().min(1, "Conteúdo do acordo é obrigatório"),
  evaluationCriteria: z.string().nullable().default(null),
  status: agreementStatusSchema.default("ACTIVE"),
  reviewDate: z.coerce.date().nullable().default(null),
  version: z.number().int().positive().default(1),
});

export type CreateAgreementInput = z.infer<typeof createAgreementSchema>;

export function createAgreement(input: CreateAgreementInput): Agreement {
  const data = createAgreementSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
