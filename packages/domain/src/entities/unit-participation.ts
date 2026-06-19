import { z } from "zod";

export interface UnitParticipation {
  id: string;
  unitId: string;
  personId: string;
  roleId: string | null;
  since: Date;
  until: Date | null;
  createdAt: Date;
}

export const createUnitParticipationSchema = z.object({
  unitId: z.string().cuid(),
  personId: z.string().cuid(),
  roleId: z.string().cuid().nullable().default(null),
  since: z.coerce.date().default(() => new Date()),
  until: z.coerce.date().nullable().default(null),
});

export type CreateUnitParticipationInput = z.infer<
  typeof createUnitParticipationSchema
>;

export function createUnitParticipation(
  input: CreateUnitParticipationInput,
): UnitParticipation {
  const data = createUnitParticipationSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
  };
}
