import { z } from "zod";

export const emailSchema = z
  .string()
  .email("E-mail inválido")
  .max(255, "E-mail muito longo")
  .transform((v) => v.toLowerCase().trim());

export type Email = z.infer<typeof emailSchema>;

export function parseEmail(input: unknown): Email {
  return emailSchema.parse(input);
}
