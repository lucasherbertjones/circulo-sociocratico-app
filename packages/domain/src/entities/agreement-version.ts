import { z } from "zod";

export interface AgreementVersion {
  id: string;
  agreementId: string;
  version: number;
  body: string;
  changeReason: string | null;
  createdAt: Date;
}

export const createAgreementVersionSchema = z.object({
  agreementId: z.string().cuid(),
  version: z.number().int().positive(),
  body: z.string().min(1, "Conteúdo da versão é obrigatório"),
  changeReason: z.string().nullable().default(null),
});

export type CreateAgreementVersionInput = z.infer<
  typeof createAgreementVersionSchema
>;

export function createAgreementVersion(
  input: CreateAgreementVersionInput,
): AgreementVersion {
  const data = createAgreementVersionSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
  };
}
