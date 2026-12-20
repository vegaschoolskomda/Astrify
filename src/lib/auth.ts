import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readStore, writeStore, makeId, type StoredUserRecord } from "./store";
import { generateSecureToken, sha256Hex } from "./security";
import type { SessionUser } from "./types";

export const SESSION_COOKIE_NAME = "astrify_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export function toSessionUser(record: StoredUserRecord): SessionUser {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    whatsapp: record.whatsapp,
    role: record.role,
    isActive: record.isActive,
    routerBalanceIdr: record.routerBalanceIdr,
    createdAt: record.createdAt,
  };
}

export async function createSessionCookie(userId: string): Promise<void> {
  const token = generateSecureToken(32);
  const tokenHash = sha256Hex(token);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

  const store = readStore();
  // Remove expired sessions during write
  store.sessions = store.sessions.filter(
    (s) => new Date(s.expiresAt).getTime() > now.getTime()
  );
  store.sessions.push({
    id: makeId("ses"),
    userId,
    tokenHash,
    expiresAt: expiresAt.toISOString(),
    createdAt: now.toISOString(),
  });
  writeStore(store);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (rawToken) {
    const tokenHash = sha256Hex(rawToken);
    const store = readStore();
    store.sessions = store.sessions.filter((s) => s.tokenHash !== tokenHash);
    writeStore(store);
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = sha256Hex(rawToken);
  const store = readStore();
  const session = store.sessions.find((s) => s.tokenHash === tokenHash);
  if (!session) return null;

  if (new Date(session.expiresAt).getTime() <= Date.now()) {
    return null;
  }

  const user = store.users.find((u) => u.id === session.userId);
  if (!user || !user.isActive) return null;

  return toSessionUser(user);
}

export async function requireUser(nextPath?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    const target = nextPath
      ? `/login?next=${encodeURIComponent(nextPath)}`
      : "/login";
    redirect(target);
  }
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/admin");
  }
  if (user.role !== "ADMIN") {
    redirect("/dashboard?error=admin-only");
  }
  return user;
}
