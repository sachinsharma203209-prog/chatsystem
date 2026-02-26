export type AuthPayload = { userId: string; email: string };

export function buildSessionToken(userId: string) {
  return `session_${userId}`;
}
