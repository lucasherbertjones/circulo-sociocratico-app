import { z } from "zod";

export const PersonScope = {
  INTERNA: "INTERNA",
  EXTERNA: "EXTERNA",
} as const;

export type PersonScope = (typeof PersonScope)[keyof typeof PersonScope];

export const personScopeSchema = z.enum(["INTERNA", "EXTERNA"]);
