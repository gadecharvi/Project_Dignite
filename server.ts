import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { and, desc, eq, ilike, or, sql } from 'drizzle-orm';
import { db } from './src/db/index.ts';
import {
  adminSettings,
  blogPosts,
  contactSubmissions,
  galleryItems,
  globalMessages,
  initiatives,
  siteStats,
  teamMembers,
} from './src/db/schema.ts';
import { ensureSeeded } from './src/db/seed.ts';
import { findCountryByNameOrCode } from './src/lib/countries.ts';
import {
  AuthRequest,
  issuePasscodeSessionToken,
  requireAdmin,
  syncFirebaseUser,
} from './src/middleware/auth.ts';
import { adminAuth } from './src/lib/firebase-admin.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MESSAGE_CATEGORIES = new Set([
  'Kindness',
  'Equality',
  'Respect',
  'Inspiration',
  'Hope',
  'Intergenerational Connection',
  'Personal Experience',
]);

const CARD_STYLES = ['soft-blue', 'white', 'gingham'] as const;

// Simple in-memory rate limiter for public submissions
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isSafeUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const computed = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '1mb' }));

  // ==================== PUBLIC READ ENDPOINTS ====================

  app.get('/api/bootstrap', async (_req, res) => {
    try {
      await ensureSeeded();
      const [stats, team, initList, gallery, posts, featuredMsg, approvedCountRow] =
        await Promise.all([
          db.select().from(siteStats).orderBy(siteStats.id),
          db.select().from(teamMembers).orderBy(teamMembers.displayOrder, teamMembers.id),
          db.select().from(initiatives).orderBy(desc(initiatives.isFeatured), initiatives.id),
          db.select().from(galleryItems).orderBy(desc(galleryItems.id)),
          db.select().from(blogPosts).orderBy(desc(blogPosts.isFeatured), desc(blogPosts.id)),
          db
            .select()
            .from(globalMessages)
            .where(and(eq(globalMessages.status, 'approved'), eq(globalMessages.isFeatured, true)))
            .orderBy(desc(globalMessages.approvedAt))
            .limit(1),
          db
            .select({ count: sql<number>`count(*)::int` })
            .from(globalMessages)
            .where(eq(globalMessages.status, 'approved')),
        ]);

      const recentApproved = await db
        .select()
        .from(globalMessages)
        .where(eq(globalMessages.status, 'approved'))
        .orderBy(desc(globalMessages.approvedAt), desc(globalMessages.id))
        .limit(4);

      res.json({
        stats,
        team,
        initiatives: initList,
        gallery,
        posts,
        featuredMessage: featuredMsg[0] ?? null,
        recentMessages: recentApproved,
        totalApprovedMessages: approvedCountRow[0]?.count ?? 0,
      });
    } catch (error) {
      console.error('Failed to load bootstrap data:', error);
      res.status(500).json({ error: 'Unable to load site data right now. Please refresh.' });
    }
  });

  app.get('/api/stats', async (_req, res) => {
    try {
      await ensureSeeded();
      const rows = await db.select().from(siteStats).orderBy(siteStats.id);
      res.json(rows);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      res.status(500).json({ error: 'Failed to load impact statistics.' });
    }
  });

  app.get('/api/team', async (_req, res) => {
    try {
      await ensureSeeded();
      const rows = await db
        .select()
        .from(teamMembers)
        .orderBy(teamMembers.displayOrder, teamMembers.id);
      res.json(rows);
    } catch (error) {
      console.error('Failed to fetch team:', error);
      res.status(500).json({ error: 'Failed to load team directory.' });
    }
  });

  app.get('/api/initiatives', async (_req, res) => {
    try {
      await ensureSeeded();
      const rows = await db
        .select()
        .from(initiatives)
        .orderBy(desc(initiatives.isFeatured), initiatives.id);
      res.json(rows);
    } catch (error) {
      console.error('Failed to fetch initiatives:', error);
      res.status(500).json({ error: 'Failed to load initiatives.' });
    }
  });

  app.get('/api/initiatives/:slug', async (req, res) => {
    try {
      await ensureSeeded();
      const slug = sanitizeText(req.params.slug, 100);
      const rows = await db
        .select()
        .from(initiatives)
        .where(eq(initiatives.slug, slug))
        .limit(1);
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Initiative not found.' });
      }
      res.json(rows[0]);
    } catch (error) {
      console.error('Failed to fetch initiative detail:', error);
      res.status(500).json({ error: 'Failed to load initiative details.' });
    }
  });

  app.get('/api/gallery', async (_req, res) => {
    try {
      await ensureSeeded();
      const rows = await db.select().from(galleryItems).orderBy(desc(galleryItems.id));
      res.json(rows);
    } catch (error) {
      console.error('Failed to fetch gallery:', error);
      res.status(500).json({ error: 'Failed to load gallery.' });
    }
  });

  app.get('/api/blog', async (_req, res) => {
    try {
      await ensureSeeded();
      const rows = await db
        .select()
        .from(blogPosts)
        .orderBy(desc(blogPosts.isFeatured), desc(blogPosts.id));
      res.json(rows);
    } catch (error) {
      console.error('Failed to fetch blog posts:', error);
      res.status(500).json({ error: 'Failed to load stories.' });
    }
  });

  app.get('/api/blog/:slug', async (req, res) => {
    try {
      await ensureSeeded();
      const slug = sanitizeText(req.params.slug, 100);
      const rows = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Article not found.' });
      }
      res.json(rows[0]);
    } catch (error) {
      console.error('Failed to fetch blog post:', error);
      res.status(500).json({ error: 'Failed to load article.' });
    }
  });

  // ==================== GLOBAL MESSAGES (PUBLIC) ====================

  app.get('/api/messages', async (req, res) => {
    try {
      const search = sanitizeText(req.query.search, 100);
      const category = sanitizeText(req.query.category, 60);
      const country = sanitizeText(req.query.country, 80);
      const limitParam = Math.min(Math.max(Number(req.query.limit) || 12, 1), 60);
      const offsetParam = Math.max(Number(req.query.offset) || 0, 0);

      const conditions = [eq(globalMessages.status, 'approved')];

      if (category && category !== 'All') {
        conditions.push(eq(globalMessages.category, category));
      }
      if (country && country !== 'All') {
        conditions.push(eq(globalMessages.country, country));
      }
      if (search) {
        const pattern = `%${search}%`;
        conditions.push(
          or(
            ilike(globalMessages.message, pattern),
            ilike(globalMessages.country, pattern),
            ilike(globalMessages.authorName, pattern)
          )!
        );
      }

      const whereClause = and(...conditions);

      const [items, filteredCountRow, totalApprovedRow, featuredRows, countriesRows] =
        await Promise.all([
          db
            .select()
            .from(globalMessages)
            .where(whereClause)
            .orderBy(desc(globalMessages.approvedAt), desc(globalMessages.id))
            .limit(limitParam)
            .offset(offsetParam),
          db
            .select({ count: sql<number>`count(*)::int` })
            .from(globalMessages)
            .where(whereClause),
          db
            .select({ count: sql<number>`count(*)::int` })
            .from(globalMessages)
            .where(eq(globalMessages.status, 'approved')),
          db
            .select()
            .from(globalMessages)
            .where(and(eq(globalMessages.status, 'approved'), eq(globalMessages.isFeatured, true)))
            .orderBy(desc(globalMessages.approvedAt), desc(globalMessages.id))
            .limit(1),
          db
            .select({
              country: globalMessages.country,
              countryCode: globalMessages.countryCode,
              countryFlag: globalMessages.countryFlag,
              count: sql<number>`count(*)::int`,
            })
            .from(globalMessages)
            .where(eq(globalMessages.status, 'approved'))
            .groupBy(
              globalMessages.country,
              globalMessages.countryCode,
              globalMessages.countryFlag
            )
            .orderBy(desc(sql`count(*)`), globalMessages.country),
        ]);

      res.json({
        messages: items,
        filteredTotal: filteredCountRow[0]?.count ?? 0,
        totalApproved: totalApprovedRow[0]?.count ?? 0,
        featuredMessage: featuredRows[0] ?? null,
        participatingCountries: countriesRows,
      });
    } catch (error) {
      console.error('Failed to fetch global messages:', error);
      res.status(500).json({ error: 'Unable to load global messages.' });
    }
  });

  app.post('/api/messages', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`msg:${clientIp}`, 6, 10 * 60 * 1000)) {
      return res
        .status(429)
        .json({ error: 'Too many submissions. Please wait a few minutes before sharing again.' });
    }

    try {
      const { authorName, isAnonymous, country, message, category, website } = req.body ?? {};

      // Honeypot check for automated spam bots
      if (typeof website === 'string' && website.trim().length > 0) {
        return res.status(201).json({
          ok: true,
          message: 'Thank you — your message has been submitted for review.',
        });
      }

      const cleanCountryInput = sanitizeText(country, 80);
      const matchedCountry = findCountryByNameOrCode(cleanCountryInput);
      if (!matchedCountry) {
        return res.status(400).json({ error: 'Please select a valid country.' });
      }

      const cleanCategory = sanitizeText(category, 60);
      if (!MESSAGE_CATEGORIES.has(cleanCategory)) {
        return res.status(400).json({ error: 'Please select a valid message category.' });
      }

      const cleanMessage = sanitizeText(message, 500);
      if (cleanMessage.length < 8) {
        return res
          .status(400)
          .json({ error: 'Please write a message of at least 8 characters.' });
      }

      // Basic link spam guard
      if (/(https?:\/\/|www\.)/i.test(cleanMessage)) {
        return res
          .status(400)
          .json({ error: 'For community safety, external URLs are not permitted in messages.' });
      }

      const anonFlag = Boolean(isAnonymous);
      const cleanName = anonFlag
        ? 'Anonymous'
        : sanitizeText(authorName, 60) || 'Anonymous';

      const styleIndex = Math.floor(Math.random() * CARD_STYLES.length);
      const cardStyle = CARD_STYLES[styleIndex];

      const inserted = await db
        .insert(globalMessages)
        .values({
          authorName: cleanName,
          isAnonymous: anonFlag || cleanName === 'Anonymous',
          country: matchedCountry.name,
          countryCode: matchedCountry.code,
          countryFlag: matchedCountry.flag,
          message: cleanMessage,
          category: cleanCategory,
          status: 'pending',
          isFeatured: false,
          appreciationCount: 0,
          cardStyle,
        })
        .returning({ id: globalMessages.id, status: globalMessages.status });

      res.status(201).json({
        ok: true,
        id: inserted[0].id,
        status: inserted[0].status,
        message:
          'Thank you for sharing your voice. Your message has been received and will appear on the Global Wall once reviewed by the Dignité team.',
      });
    } catch (error) {
      console.error('Failed to submit global message:', error);
      res.status(500).json({ error: 'Could not save your message. Please try again.' });
    }
  });

  app.post('/api/messages/:id/appreciate', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`like:${clientIp}`, 60, 5 * 60 * 1000)) {
      return res.status(429).json({ error: 'Too many appreciations right now.' });
    }

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid message ID.' });
    }

    try {
      const updated = await db
        .update(globalMessages)
        .set({
          appreciationCount: sql`${globalMessages.appreciationCount} + 1`,
        })
        .where(and(eq(globalMessages.id, id), eq(globalMessages.status, 'approved')))
        .returning({
          id: globalMessages.id,
          appreciationCount: globalMessages.appreciationCount,
        });

      if (updated.length === 0) {
        return res.status(404).json({ error: 'Approved message not found.' });
      }
      res.json(updated[0]);
    } catch (error) {
      console.error('Failed to appreciate message:', error);
      res.status(500).json({ error: 'Failed to update appreciation.' });
    }
  });

  // ==================== CONTACT & ENQUIRIES ====================

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`contact:${clientIp}`, 5, 10 * 60 * 1000)) {
      return res
        .status(429)
        .json({ error: 'Too many enquiries sent recently. Please try again shortly.' });
    }

    try {
      const { enquiryType, name, email, organization, message, website } = req.body ?? {};
      if (typeof website === 'string' && website.trim().length > 0) {
        return res.status(201).json({ ok: true });
      }

      const cleanType = sanitizeText(enquiryType, 40) || 'General';
      const cleanName = sanitizeText(name, 80);
      const cleanEmail = sanitizeText(email, 120);
      const cleanOrg = sanitizeText(organization, 120);
      const cleanMessage = sanitizeText(message, 2000);

      if (cleanName.length < 2) {
        return res.status(400).json({ error: 'Please enter your name.' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }
      if (cleanMessage.length < 10) {
        return res.status(400).json({ error: 'Please share a brief message (at least 10 characters).' });
      }

      await db.insert(contactSubmissions).values({
        enquiryType: cleanType,
        name: cleanName,
        email: cleanEmail,
        organization: cleanOrg,
        message: cleanMessage,
        status: 'new',
      });

      res.status(201).json({
        ok: true,
        message: 'Thank you for reaching out. The Project Dignité team has received your enquiry.',
      });
    } catch (error) {
      console.error('Failed to submit contact enquiry:', error);
      res.status(500).json({ error: 'Unable to submit enquiry right now.' });
    }
  });

  // ==================== ADMIN AUTHENTICATION ====================

  app.get('/api/admin/auth/status', async (_req, res) => {
    try {
      const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
      const dbHash = await db
        .select()
        .from(adminSettings)
        .where(eq(adminSettings.settingKey, 'admin_passcode_hash'))
        .limit(1);

      res.json({
        passcodeConfigured: envPasscode.length > 0 || dbHash.length > 0,
        usingEnvPasscode: envPasscode.length > 0,
        googleSignInAvailable: true,
      });
    } catch (error) {
      console.error('Failed to check admin auth status:', error);
      res.status(500).json({ error: 'Unable to check authentication status.' });
    }
  });

  app.post('/api/admin/auth/setup', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`setup:${clientIp}`, 5, 10 * 60 * 1000)) {
      return res.status(429).json({ error: 'Too many attempts. Please wait a few minutes.' });
    }

    try {
      const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
      if (envPasscode.length > 0) {
        return res
          .status(403)
          .json({ error: 'Admin passcode is already managed via server configuration.' });
      }

      const existing = await db
        .select()
        .from(adminSettings)
        .where(eq(adminSettings.settingKey, 'admin_passcode_hash'))
        .limit(1);

      if (existing.length > 0) {
        return res.status(409).json({ error: 'Admin passcode has already been claimed.' });
      }

      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (passcode.length < 8 || passcode.length > 100) {
        return res
          .status(400)
          .json({ error: 'Please choose an admin passcode between 8 and 100 characters.' });
      }

      const hashed = hashPasscode(passcode);
      await db.insert(adminSettings).values({
        settingKey: 'admin_passcode_hash',
        settingValue: hashed,
      });

      const token = issuePasscodeSessionToken();
      res.status(201).json({
        token,
        user: { email: 'admin@projectdignite.local', name: 'Dignité Administrator', role: 'admin' },
      });
    } catch (error) {
      console.error('Admin passcode setup error:', error);
      res.status(500).json({ error: 'Unable to set up admin passcode.' });
    }
  });

  app.post('/api/admin/auth/login', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`login:${clientIp}`, 10, 10 * 60 * 1000)) {
      return res.status(429).json({ error: 'Too many login attempts. Please wait a few minutes.' });
    }

    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (!passcode) {
        return res.status(400).json({ error: 'Please enter the admin passcode.' });
      }

      const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
      let valid = false;

      if (envPasscode.length > 0) {
        const providedBuf = Buffer.from(passcode);
        const expectedBuf = Buffer.from(envPasscode);
        valid =
          providedBuf.length === expectedBuf.length &&
          crypto.timingSafeEqual(providedBuf, expectedBuf);
      } else {
        const stored = await db
          .select()
          .from(adminSettings)
          .where(eq(adminSettings.settingKey, 'admin_passcode_hash'))
          .limit(1);

        if (stored.length === 0) {
          return res
            .status(400)
            .json({ error: 'No admin passcode configured yet. Complete first-run setup first.' });
        }
        valid = verifyPasscodeHash(passcode, stored[0].settingValue);
      }

      if (!valid) {
        return res.status(401).json({ error: 'Incorrect admin passcode.' });
      }

      const token = issuePasscodeSessionToken();
      res.json({
        token,
        user: { email: 'admin@projectdignite.local', name: 'Dignité Administrator', role: 'admin' },
      });
    } catch (error) {
      console.error('Admin login error:', error);
      res.status(500).json({ error: 'Authentication failed.' });
    }
  });

  app.post('/api/admin/auth/firebase-verify', async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing token.' });
    }
    try {
      const token = authHeader.slice('Bearer '.length).trim();
      const decoded = await adminAuth.verifyIdToken(token);
      const dbUser = await syncFirebaseUser(decoded.uid, decoded.email || '', decoded.name || '');
      if (dbUser.role !== 'admin') {
        return res.status(403).json({
          error: `Signed in as ${dbUser.email}, which does not have administrator access.`,
        });
      }
      res.json({
        user: {
          uid: dbUser.uid,
          email: dbUser.email,
          name: dbUser.name || dbUser.email,
          role: dbUser.role,
        },
      });
    } catch (error) {
      console.error('Firebase token verify error:', error);
      res.status(401).json({ error: 'Invalid or expired sign-in token.' });
    }
  });

  // ==================== ADMIN PROTECTED ROUTES ====================

  app.get('/api/admin/overview', requireAdmin, async (_req: AuthRequest, res) => {
    try {
      await ensureSeeded();
      const [messages, team, initList, gallery, posts, stats, contacts] = await Promise.all([
        db.select().from(globalMessages).orderBy(desc(globalMessages.createdAt), desc(globalMessages.id)),
        db.select().from(teamMembers).orderBy(teamMembers.displayOrder, teamMembers.id),
        db.select().from(initiatives).orderBy(desc(initiatives.isFeatured), initiatives.id),
        db.select().from(galleryItems).orderBy(desc(galleryItems.id)),
        db.select().from(blogPosts).orderBy(desc(blogPosts.id)),
        db.select().from(siteStats).orderBy(siteStats.id),
        db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt)),
      ]);

      res.json({
        messages,
        team,
        initiatives: initList,
        gallery,
        posts,
        stats,
        contacts,
      });
    } catch (error) {
      console.error('Admin overview failed:', error);
      res.status(500).json({ error: 'Failed to load admin overview.' });
    }
  });

  // Moderate Global Messages
  app.patch('/api/admin/messages/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid message ID.' });
    }
    try {
      const { status, isFeatured } = req.body ?? {};
      const updates: Partial<typeof globalMessages.$inferInsert> = {};

      if (status === 'approved' || status === 'rejected' || status === 'pending') {
        updates.status = status;
        if (status === 'approved') {
          updates.approvedAt = new Date();
        }
      }
      if (typeof isFeatured === 'boolean') {
        if (isFeatured) {
          await db.update(globalMessages).set({ isFeatured: false });
        }
        updates.isFeatured = isFeatured;
      }

      const updated = await db
        .update(globalMessages)
        .set(updates)
        .where(eq(globalMessages.id, id))
        .returning();

      if (updated.length === 0) {
        return res.status(404).json({ error: 'Message not found.' });
      }
      res.json(updated[0]);
    } catch (error) {
      console.error('Update message failed:', error);
      res.status(500).json({ error: 'Failed to update message.' });
    }
  });

  app.delete('/api/admin/messages/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid message ID.' });
    }
    try {
      await db.delete(globalMessages).where(eq(globalMessages.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Delete message failed:', error);
      res.status(500).json({ error: 'Failed to delete message.' });
    }
  });

  // Manage Team Members
  app.post('/api/admin/team', requireAdmin, async (req, res) => {
    try {
      const fullName = sanitizeText(req.body?.fullName, 80);
      if (!fullName) return res.status(400).json({ error: 'Full name is required.' });
      const photoUrl = sanitizeText(req.body?.photoUrl, 400);
      if (!isSafeUrl(photoUrl)) return res.status(400).json({ error: 'Invalid photo URL.' });

      const inserted = await db
        .insert(teamMembers)
        .values({
          fullName,
          designation: sanitizeText(req.body?.designation, 100),
          tier: ['leadership', 'core', 'member'].includes(req.body?.tier) ? req.body.tier : 'member',
          intro: sanitizeText(req.body?.intro, 500),
          responsibilities: sanitizeText(req.body?.responsibilities, 500),
          instagramHandle: sanitizeText(req.body?.instagramHandle, 60).replace(/^@/, ''),
          photoUrl,
          displayOrder: Number(req.body?.displayOrder) || 99,
        })
        .returning();
      res.status(201).json(inserted[0]);
    } catch (error) {
      console.error('Create team member failed:', error);
      res.status(500).json({ error: 'Failed to add team member.' });
    }
  });

  app.patch('/api/admin/team/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      const photoUrl = req.body?.photoUrl !== undefined ? sanitizeText(req.body.photoUrl, 400) : undefined;
      if (photoUrl !== undefined && !isSafeUrl(photoUrl)) {
        return res.status(400).json({ error: 'Invalid photo URL.' });
      }
      const updates: Partial<typeof teamMembers.$inferInsert> = {};
      if (req.body?.fullName !== undefined) updates.fullName = sanitizeText(req.body.fullName, 80);
      if (req.body?.designation !== undefined) updates.designation = sanitizeText(req.body.designation, 100);
      if (['leadership', 'core', 'member'].includes(req.body?.tier)) updates.tier = req.body.tier;
      if (req.body?.intro !== undefined) updates.intro = sanitizeText(req.body.intro, 500);
      if (req.body?.responsibilities !== undefined) updates.responsibilities = sanitizeText(req.body.responsibilities, 500);
      if (req.body?.instagramHandle !== undefined) updates.instagramHandle = sanitizeText(req.body.instagramHandle, 60).replace(/^@/, '');
      if (photoUrl !== undefined) updates.photoUrl = photoUrl;
      if (typeof req.body?.displayOrder === 'number') updates.displayOrder = req.body.displayOrder;

      const updated = await db.update(teamMembers).set(updates).where(eq(teamMembers.id, id)).returning();
      if (updated.length === 0) return res.status(404).json({ error: 'Team member not found.' });
      res.json(updated[0]);
    } catch (error) {
      console.error('Update team member failed:', error);
      res.status(500).json({ error: 'Failed to update team member.' });
    }
  });

  app.delete('/api/admin/team/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      await db.delete(teamMembers).where(eq(teamMembers.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Delete team member failed:', error);
      res.status(500).json({ error: 'Failed to remove team member.' });
    }
  });

  // Manage Initiatives
  app.post('/api/admin/initiatives', requireAdmin, async (req, res) => {
    try {
      const title = sanitizeText(req.body?.title, 120);
      if (!title) return res.status(400).json({ error: 'Title is required.' });
      const imageUrl = sanitizeText(req.body?.imageUrl, 400);
      if (!isSafeUrl(imageUrl)) return res.status(400).json({ error: 'Invalid image URL.' });

      const baseSlug = slugify(title) || 'initiative';
      const slug = `${baseSlug}-${Date.now().toString(36)}`;
      const inserted = await db
        .insert(initiatives)
        .values({
          slug,
          title,
          category: sanitizeText(req.body?.category, 80) || 'Community Service',
          description: sanitizeText(req.body?.description, 2000),
          objective: sanitizeText(req.body?.objective, 600),
          targetCommunity: sanitizeText(req.body?.targetCommunity, 300),
          status: sanitizeText(req.body?.status, 60) || 'Upcoming / Planning',
          dateLabel: sanitizeText(req.body?.dateLabel, 60) || 'Planned',
          outcomes: sanitizeText(req.body?.outcomes, 1000),
          imageUrl,
          isFeatured: Boolean(req.body?.isFeatured),
        })
        .returning();
      res.status(201).json(inserted[0]);
    } catch (error) {
      console.error('Create initiative failed:', error);
      res.status(500).json({ error: 'Failed to create initiative.' });
    }
  });

  app.patch('/api/admin/initiatives/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      const imageUrl = req.body?.imageUrl !== undefined ? sanitizeText(req.body.imageUrl, 400) : undefined;
      if (imageUrl !== undefined && !isSafeUrl(imageUrl)) {
        return res.status(400).json({ error: 'Invalid image URL.' });
      }
      const updates: Partial<typeof initiatives.$inferInsert> = {};
      if (req.body?.title !== undefined) updates.title = sanitizeText(req.body.title, 120);
      if (req.body?.category !== undefined) updates.category = sanitizeText(req.body.category, 80);
      if (req.body?.description !== undefined) updates.description = sanitizeText(req.body.description, 2000);
      if (req.body?.objective !== undefined) updates.objective = sanitizeText(req.body.objective, 600);
      if (req.body?.targetCommunity !== undefined) updates.targetCommunity = sanitizeText(req.body.targetCommunity, 300);
      if (req.body?.status !== undefined) updates.status = sanitizeText(req.body.status, 60);
      if (req.body?.dateLabel !== undefined) updates.dateLabel = sanitizeText(req.body.dateLabel, 60);
      if (req.body?.outcomes !== undefined) updates.outcomes = sanitizeText(req.body.outcomes, 1000);
      if (imageUrl !== undefined) updates.imageUrl = imageUrl;
      if (typeof req.body?.isFeatured === 'boolean') updates.isFeatured = req.body.isFeatured;

      const updated = await db.update(initiatives).set(updates).where(eq(initiatives.id, id)).returning();
      if (updated.length === 0) return res.status(404).json({ error: 'Initiative not found.' });
      res.json(updated[0]);
    } catch (error) {
      console.error('Update initiative failed:', error);
      res.status(500).json({ error: 'Failed to update initiative.' });
    }
  });

  app.delete('/api/admin/initiatives/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      await db.delete(initiatives).where(eq(initiatives.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Delete initiative failed:', error);
      res.status(500).json({ error: 'Failed to delete initiative.' });
    }
  });

  // Manage Gallery
  app.post('/api/admin/gallery', requireAdmin, async (req, res) => {
    try {
      const title = sanitizeText(req.body?.title, 120);
      const mediaUrl = sanitizeText(req.body?.mediaUrl, 400);
      if (!title || !mediaUrl) return res.status(400).json({ error: 'Title and media URL are required.' });
      if (!isSafeUrl(mediaUrl)) return res.status(400).json({ error: 'Invalid media URL.' });

      const inserted = await db
        .insert(galleryItems)
        .values({
          title,
          caption: sanitizeText(req.body?.caption, 400),
          category: sanitizeText(req.body?.category, 60) || 'Community Engagement',
          mediaType: req.body?.mediaType === 'video' ? 'video' : 'image',
          mediaUrl,
          eventName: sanitizeText(req.body?.eventName, 120),
          eventDate: sanitizeText(req.body?.eventDate, 60),
        })
        .returning();
      res.status(201).json(inserted[0]);
    } catch (error) {
      console.error('Create gallery item failed:', error);
      res.status(500).json({ error: 'Failed to add gallery item.' });
    }
  });

  app.delete('/api/admin/gallery/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      await db.delete(galleryItems).where(eq(galleryItems.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Delete gallery item failed:', error);
      res.status(500).json({ error: 'Failed to remove gallery item.' });
    }
  });

  // Manage Blog Posts
  app.post('/api/admin/blog', requireAdmin, async (req, res) => {
    try {
      const title = sanitizeText(req.body?.title, 160);
      const content = sanitizeText(req.body?.content, 12000);
      if (!title || !content) return res.status(400).json({ error: 'Title and content are required.' });
      const coverImageUrl = sanitizeText(req.body?.coverImageUrl, 400);
      if (!isSafeUrl(coverImageUrl)) return res.status(400).json({ error: 'Invalid cover image URL.' });

      const baseSlug = slugify(title) || 'story';
      const slug = `${baseSlug}-${Date.now().toString(36)}`;
      const inserted = await db
        .insert(blogPosts)
        .values({
          slug,
          title,
          excerpt: sanitizeText(req.body?.excerpt, 400) || content.slice(0, 180),
          content,
          author: sanitizeText(req.body?.author, 80) || 'Project Dignité',
          category: sanitizeText(req.body?.category, 80) || 'Stories of Kindness',
          readingTime: sanitizeText(req.body?.readingTime, 30) || '4 min read',
          coverImageUrl,
          publishedDate:
            sanitizeText(req.body?.publishedDate, 40) ||
            new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          isFeatured: Boolean(req.body?.isFeatured),
        })
        .returning();
      res.status(201).json(inserted[0]);
    } catch (error) {
      console.error('Create blog post failed:', error);
      res.status(500).json({ error: 'Failed to publish article.' });
    }
  });

  app.delete('/api/admin/blog/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      await db.delete(blogPosts).where(eq(blogPosts.id, id));
      res.json({ ok: true });
    } catch (error) {
      console.error('Delete blog post failed:', error);
      res.status(500).json({ error: 'Failed to delete article.' });
    }
  });

  // Update Editable Site Statistics
  app.patch('/api/admin/stats/:statKey', requireAdmin, async (req, res) => {
    const statKey = sanitizeText(req.params.statKey, 60);
    try {
      const rawValue = req.body?.value;
      const isPlaceholder = Boolean(req.body?.isPlaceholder);
      const numericValue =
        rawValue === null || rawValue === '' || rawValue === undefined
          ? null
          : Math.max(0, Math.floor(Number(rawValue)));
      const suffix = sanitizeText(req.body?.suffix, 12);

      const updated = await db
        .update(siteStats)
        .set({
          value: isPlaceholder ? null : numericValue,
          isPlaceholder: isPlaceholder || numericValue === null,
          suffix,
          updatedAt: new Date(),
        })
        .where(eq(siteStats.statKey, statKey))
        .returning();

      if (updated.length === 0) return res.status(404).json({ error: 'Stat key not found.' });
      res.json(updated[0]);
    } catch (error) {
      console.error('Update stat failed:', error);
      res.status(500).json({ error: 'Failed to update statistic.' });
    }
  });

  // Manage Contact Enquiries
  app.patch('/api/admin/contact/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid ID.' });
    try {
      const status = ['new', 'reviewed', 'archived'].includes(req.body?.status)
        ? req.body.status
        : 'reviewed';
      const updated = await db
        .update(contactSubmissions)
        .set({ status })
        .where(eq(contactSubmissions.id, id))
        .returning();
      res.json(updated[0]);
    } catch (error) {
      console.error('Update contact submission failed:', error);
      res.status(500).json({ error: 'Failed to update enquiry.' });
    }
  });

  // ==================== VITE / STATIC SERVING ====================

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Project Dignité server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Project Dignité server:', err);
  process.exit(1);
});
