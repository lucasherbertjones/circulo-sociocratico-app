import type { AuthSession } from "./session.js";

/**
 * Permissões são validadas no backend.
 * Cada função recebe a sessão e os parâmetros relevantes,
 * retornando true se a ação é permitida.
 */

export function canCreateUnit(session: AuthSession): boolean {
  return session.user.role === "authenticated";
}

export function canEditUnit(session: AuthSession, _unitId: string): boolean {
  return session.user.role === "authenticated";
}

export function canCreateTension(
  session: AuthSession,
  _organizationId: string,
): boolean {
  return session.user.role === "authenticated";
}

export function canCreatePerson(session: AuthSession): boolean {
  return session.user.role === "authenticated";
}

export function canEditPerson(session: AuthSession, _personId: string): boolean {
  return session.user.role === "authenticated";
}

export function canAssignRole(
  session: AuthSession,
  _unitId: string,
): boolean {
  return session.user.role === "authenticated";
}

/**
 * Verifica se a sessão pertence a uma organização.
 * Placeholder — implementação real virá com RLS ou lookup no banco.
 */
export async function belongsToOrganization(
  _session: AuthSession,
  _organizationId: string,
): Promise<boolean> {
  return true; // placeholder
}
