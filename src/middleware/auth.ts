import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';

const EPHEMERAL_SIGNING_SECRET = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  return process.env.SESSION_SECRET || EPHEMERAL_SIGNING_SECRET;
}

export interface AdminTokenPayload {
  sub: string;
  email: string;
  role: 'admin';
  exp: number;
}

export function issuePasscodeSessionToken(email = 'admin@projectdignite.local'): string {
  const payload: AdminTokenPayload = {
    sub: 'passcode-admin',
    email,
    role: 'admin',
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `pd_admin.${encoded}.${sig}`;
}

export function verifyPasscodeSessionToken(token: string): AdminTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'pd_admin') return null;
  const [, encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as AdminTokenPayload;
    if (!parsed || parsed.role !== 'admin' || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export interface AuthRequest extends Request {
  authUser?: {
    uid: string;
    email: string;
    name: string;
    role: 'admin' | 'viewer';
  };
}

function getAllowedAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS || 'gadecharvi@gmail.com';
  return new Set(
    raw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
}

export async function syncFirebaseUser(uid: string, email: string, name = '') {
  const normalizedEmail = email.trim().toLowerCase();
  const allowlist = getAllowedAdminEmails();
  const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);

  if (existing.length > 0) {
    const current = existing[0];
    const shouldBeAdmin = allowlist.has(normalizedEmail) || current.role === 'admin';
    const nextRole = shouldBeAdmin ? 'admin' : current.role;
    if (current.email !== normalizedEmail || current.role !== nextRole || (name && current.name !== name)) {
      const updated = await db
        .update(users)
        .set({
          email: normalizedEmail,
          name: name || current.name,
          role: nextRole,
        })
        .where(eq(users.uid, uid))
        .returning();
      return updated[0];
    }
    return current;
  }

  // First-user or allowlisted email becomes admin
  const allAdmins = await db.select({ id: users.id }).from(users).where(eq(users.role, 'admin')).limit(1);
  const role = allowlist.has(normalizedEmail) || allAdmins.length === 0 ? 'admin' : 'viewer';

  const inserted = await db
    .insert(users)
    .values({
      uid,
      email: normalizedEmail,
      name,
      role,
    })
    .onConflictDoUpdate({
      target: users.uid,
      set: {
        email: normalizedEmail,
        name,
      },
    })
    .returning();

  return inserted[0];
}

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing authentication token.' });
  }

  const token = authHeader.slice('Bearer '.length).trim();

  // 1. Check signed admin passcode token
  if (token.startsWith('pd_admin.')) {
    const payload = verifyPasscodeSessionToken(token);
    if (!payload) {
      return res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    }
    req.authUser = {
      uid: payload.sub,
      email: payload.email,
      name: 'Dignité Administrator',
      role: 'admin',
    };
    return next();
  }

  // 2. Verify Firebase ID token
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const email = decoded.email || '';
    const name = decoded.name || '';
    const dbUser = await syncFirebaseUser(decoded.uid, email, name);

    if (dbUser.role !== 'admin') {
      return res.status(403).json({
        error: 'Forbidden: Your account does not have administrator permissions.',
      });
    }

    req.authUser = {
      uid: dbUser.uid,
      email: dbUser.email,
      name: dbUser.name,
      role: 'admin',
    };
    return next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(401).json({ error: 'Unauthorized: Invalid authentication token.' });
  }
};
