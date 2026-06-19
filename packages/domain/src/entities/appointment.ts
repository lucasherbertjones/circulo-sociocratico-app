import { z } from "zod";

export interface Appointment {
  id: string;
  roleId: string;
  personId: string;
  since: Date;
  until: Date | null;
  createdAt: Date;
}

export const createAppointmentSchema = z.object({
  roleId: z.string().cuid(),
  personId: z.string().cuid(),
  since: z.coerce.date().default(() => new Date()),
  until: z.coerce.date().nullable().default(null),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export function createAppointment(input: CreateAppointmentInput): Appointment {
  const data = createAppointmentSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
  };
}
