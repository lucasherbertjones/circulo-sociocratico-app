import { z } from "zod";

export const PersonType = {
  FISICA: "FISICA",
  JURIDICA: "JURIDICA",
} as const;

export type PersonType = (typeof PersonType)[keyof typeof PersonType];

export const personTypeSchema = z.enum(["FISICA", "JURIDICA"]);
