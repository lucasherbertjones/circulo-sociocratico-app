import { z } from "zod";

export const TensionStatus = {
  ABERTA: "ABERTA",
  EM_ANDAMENTO: "EM_ANDAMENTO",
  RESOLVIDA: "RESOLVIDA",
  CANCELADA: "CANCELADA",
} as const;

export type TensionStatus = (typeof TensionStatus)[keyof typeof TensionStatus];

export const tensionStatusSchema = z.enum([
  "ABERTA",
  "EM_ANDAMENTO",
  "RESOLVIDA",
  "CANCELADA",
]);
