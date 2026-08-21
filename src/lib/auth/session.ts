import { db } from "@/lib/db";
import { createSessionToken, hashSessionToken } from "@/lib/auth/password";

const SESSION_TTL_DAYS = 30;

export async function createSession(userId: string) {
  const token = createSessionToken();
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);

  await db.session.create({ data: { userId, tokenHash, expiresAt } });
  return { token, expiresAt };
}

export async function getSessionUser(token: string) {
  const tokenHash = hashSessionToken(token);
  const session = await db.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session || session.expiresAt <= new Date() || session.user.status !== "ACTIVE") {
    if (session) await db.session.delete({ where: { id: session.id } });
    return null;
  }

  return session.user;
}

export async function revokeSession(token: string) {
  await db.session.deleteMany({ where: { tokenHash: hashSessionToken(token) } });
}
