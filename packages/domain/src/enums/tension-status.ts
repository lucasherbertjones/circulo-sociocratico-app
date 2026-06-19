import { z } from "zod";

export const TensionStatus = {
  NAO_ATRIBUIDA: "NAO_ATRIBUIDA",
  ATRIBUIDA: "ATRIBUIDA",
  EM_ANALISE: "EM_ANALISE",
  CONVERTIDA_EM_PROPOSTA: "CONVERTIDA_EM_PROPOSTA",
  ARQUIVADA: "ARQUIVADA",
} as const;

export type TensionStatus = (typeof TensionStatus)[keyof typeof TensionStatus];

export const tensionStatusSchema = z.enum([
  "NAO_ATRIBUIDA",
  "ATRIBUIDA",
  "EM_ANALISE",
  "CONVERTIDA_EM_PROPOSTA",
  "ARQUIVADA",
]);
