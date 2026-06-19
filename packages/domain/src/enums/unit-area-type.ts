import { z } from "zod";

export const UnitAreaType = {
  GOVERNANCA: "GOVERNANCA",
  OPERACIONAL: "OPERACIONAL",
} as const;

export type UnitAreaType = (typeof UnitAreaType)[keyof typeof UnitAreaType];

export const unitAreaTypeSchema = z.enum(["GOVERNANCA", "OPERACIONAL"]);
