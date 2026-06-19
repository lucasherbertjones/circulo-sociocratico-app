import { z } from "zod";

export const AgreementReviewStatus = {
  AGENDADA: "AGENDADA",
  EM_PAUTA: "EM_PAUTA",
  EM_REVISAO: "EM_REVISAO",
  CONCLUIDA: "CONCLUIDA",
  ADIADA: "ADIADA",
  CONVERTIDA_EM_PROPOSTA: "CONVERTIDA_EM_PROPOSTA",
} as const;

export type AgreementReviewStatus =
  (typeof AgreementReviewStatus)[keyof typeof AgreementReviewStatus];

export const agreementReviewStatusSchema = z.enum([
  "AGENDADA",
  "EM_PAUTA",
  "EM_REVISAO",
  "CONCLUIDA",
  "ADIADA",
  "CONVERTIDA_EM_PROPOSTA",
]);
