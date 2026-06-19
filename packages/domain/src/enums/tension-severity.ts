import { z } from "zod";

export const TensionSeverity = {
  BAIXA: "BAIXA",
  MEDIA: "MEDIA",
  ALTA: "ALTA",
  CRITICA: "CRITICA",
} as const;

export type TensionSeverity =
  (typeof TensionSeverity)[keyof typeof TensionSeverity];

export const tensionSeveritySchema = z.enum([
  "BAIXA",
  "MEDIA",
  "ALTA",
  "CRITICA",
]);
