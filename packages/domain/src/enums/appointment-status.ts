import { z } from "zod";

export const AppointmentStatus = {
  FUTURA: "FUTURA",
  ATIVA: "ATIVA",
  ENCERRADA: "ENCERRADA",
} as const;

export type AppointmentStatus =
  (typeof AppointmentStatus)[keyof typeof AppointmentStatus];

export const appointmentStatusSchema = z.enum([
  "FUTURA",
  "ATIVA",
  "ENCERRADA",
]);
