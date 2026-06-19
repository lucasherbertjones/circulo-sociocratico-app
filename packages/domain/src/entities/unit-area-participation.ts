import { z } from "zod";

export interface UnitAreaParticipation {
  id: string;
  unitAreaId: string;
  personId: string;
  roleId: string | null;
  since: Date;
  until: Date | null;
  createdAt: Date;
}

export const createUnitAreaParticipationSchema = z.object({
  unitAreaId: z.string().cuid(),
  personId: z.string().cuid(),
  roleId: z.string().cuid().nullable().default(null),
  since: z.coerce.date().default(() => new Date()),
  until: z.coerce.date().nullable().default(null),
});

export type CreateUnitAreaParticipationInput = z.infer<
  typeof createUnitAreaParticipationSchema
>;

export function createUnitAreaParticipation(
  input: CreateUnitAreaParticipationInput,
): UnitAreaParticipation {
  const data = createUnitAreaParticipationSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
  };
}
