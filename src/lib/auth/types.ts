// Owner: Ivan (backend and authentication).
// Shared interface stubs so frontend work can start before the backend exists.
// Ivan will replace these with the agreed definitions.

export type MemberRole = "member" | "admin";

export interface SessionUser {
  id: string;
  email: string;
  displayName: string;
  role: MemberRole;
}
