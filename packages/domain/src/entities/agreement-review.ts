import { z } from "zod";
import {
  agreementReviewStatusSchema,
  type AgreementReviewStatus,
} from "../enums/agreement-review-status.js";

export interface AgreementReview {
  id: string;
  agreementId: string;
  status: AgreementReviewStatus;
  scheduledDate: Date;
  completedDate: Date | null;
  result: string | null;
  notes: string | null;
  createdAt: Date;
}

export const createAgreementReviewSchema = z.object({
  agreementId: z.string().cuid(),
  status: agreementReviewStatusSchema.default("AGENDADA"),
  scheduledDate: z.coerce.date(),
  completedDate: z.coerce.date().nullable().default(null),
  result: z.string().nullable().default(null),
  notes: z.string().nullable().default(null),
});

export type CreateAgreementReviewInput = z.infer<
  typeof createAgreementReviewSchema
>;

export function createAgreementReview(
  input: CreateAgreementReviewInput,
): AgreementReview {
  const data = createAgreementReviewSchema.parse(input);
  return {
    ...data,
    id: "",
    createdAt: new Date(),
  };
}
