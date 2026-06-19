// ── Enums ────────────────────────────────────────────────────────────────────
export { PersonType, personTypeSchema } from "./enums/person-type.js";
export { PersonScope, personScopeSchema } from "./enums/person-scope.js";
export { TensionStatus, tensionStatusSchema } from "./enums/tension-status.js";
export {
  AppointmentStatus,
  appointmentStatusSchema,
} from "./enums/appointment-status.js";
export {
  UnitAreaType,
  unitAreaTypeSchema,
} from "./enums/unit-area-type.js";
export {
  ProposalStatus,
  proposalStatusSchema,
} from "./enums/proposal-status.js";
export {
  AgreementStatus,
  agreementStatusSchema,
} from "./enums/agreement-status.js";
export {
  AgreementReviewStatus,
  agreementReviewStatusSchema,
} from "./enums/agreement-review-status.js";

// ── Value Objects ────────────────────────────────────────────────────────────
export { emailSchema, parseEmail } from "./value-objects/email.js";
export type { Email } from "./value-objects/email.js";

// ── Entities ─────────────────────────────────────────────────────────────────
export type { Organization } from "./entities/organization.js";
export {
  organizationSchema,
  createOrganization,
} from "./entities/organization.js";
export type { CreateOrganizationInput } from "./entities/organization.js";

export type { Person } from "./entities/person.js";
export { createPersonSchema, createPerson } from "./entities/person.js";
export type { CreatePersonInput } from "./entities/person.js";

export type { Unit } from "./entities/unit.js";
export { createUnitSchema, createUnit } from "./entities/unit.js";
export type { CreateUnitInput } from "./entities/unit.js";

export type { UnitArea } from "./entities/unit-area.js";
export { createUnitAreaSchema, createUnitArea } from "./entities/unit-area.js";
export type { CreateUnitAreaInput } from "./entities/unit-area.js";

export type { UnitAreaParticipation } from "./entities/unit-area-participation.js";
export {
  createUnitAreaParticipationSchema,
  createUnitAreaParticipation,
} from "./entities/unit-area-participation.js";
export type { CreateUnitAreaParticipationInput } from "./entities/unit-area-participation.js";

export type { UnitParticipation } from "./entities/unit-participation.js";
export {
  createUnitParticipationSchema,
  createUnitParticipation,
} from "./entities/unit-participation.js";
export type { CreateUnitParticipationInput } from "./entities/unit-participation.js";

export type { Role } from "./entities/role.js";
export { createRoleSchema, createRole } from "./entities/role.js";
export type { CreateRoleInput } from "./entities/role.js";

export type { Appointment } from "./entities/appointment.js";
export {
  createAppointmentSchema,
  createAppointment,
} from "./entities/appointment.js";
export type { CreateAppointmentInput } from "./entities/appointment.js";

export type { Tension } from "./entities/tension.js";
export { createTensionSchema, createTension } from "./entities/tension.js";
export type { CreateTensionInput } from "./entities/tension.js";

export type { Agreement } from "./entities/agreement.js";
export {
  createAgreementSchema,
  createAgreement,
} from "./entities/agreement.js";
export type { CreateAgreementInput } from "./entities/agreement.js";

export type { AgreementVersion } from "./entities/agreement-version.js";
export {
  createAgreementVersionSchema,
  createAgreementVersion,
} from "./entities/agreement-version.js";
export type { CreateAgreementVersionInput } from "./entities/agreement-version.js";

export type { AgreementReview } from "./entities/agreement-review.js";
export {
  createAgreementReviewSchema,
  createAgreementReview,
} from "./entities/agreement-review.js";
export type { CreateAgreementReviewInput } from "./entities/agreement-review.js";
