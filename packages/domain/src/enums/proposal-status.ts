import { z } from "zod";

export const ProposalStatus = {
  RASCUNHO: "RASCUNHO",
  ABERTA: "ABERTA",
  EM_DELIBERACAO: "EM_DELIBERACAO",
  APROVADA: "APROVADA",
  REJEITADA: "REJEITADA",
  RETIRADA: "RETIRADA",
} as const;

export type ProposalStatus =
  (typeof ProposalStatus)[keyof typeof ProposalStatus];

export const proposalStatusSchema = z.enum([
  "RASCUNHO",
  "ABERTA",
  "EM_DELIBERACAO",
  "APROVADA",
  "REJEITADA",
  "RETIRADA",
]);
