// ── Enums ────────────────────────────────────────────────────────────────────
export { PersonType, personTypeSchema } from "./enums/person-type.js";
export { PersonScope, personScopeSchema } from "./enums/person-scope.js";
export { TensionStatus, tensionStatusSchema } from "./enums/tension-status.js";
export {
  TensionSeverity,
  tensionSeveritySchema,
} from "./enums/tension-severity.js";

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
