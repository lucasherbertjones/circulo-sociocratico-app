import { z } from "zod";

export const AgreementStatus = {
  ACTIVE: "ACTIVE",
  EXPIRED: "EXPIRED",
  AMENDED: "AMENDED",
  ARCHIVED: "ARCHIVED",
} as const;

export type AgreementStatus =
  (typeof AgreementStatus)[keyof typeof AgreementStatus];

export const agreementStatusSchema = z.enum([
  "ACTIVE",
  "EXPIRED",
  "AMENDED",
  "ARCHIVED",
]);
