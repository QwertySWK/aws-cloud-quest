import type { Config } from '@netlify/functions';
import { getDatabase } from '@netlify/database';
import { getUser } from '@netlify/identity';

const db = getDatabase();

const VALID_AVATARS = new Set(['cloud', 'shield', 'rocket', 'cpu', 'network', 'crown']);

interface StoredProfileRow {
  user_id: string;
  display_name: string;
  avatar_key: string;
  xp: number;
  coins: number;
  completed_modules_count: number;
  progress_json: Record<string, unknown>;
  updated_at: string;
}

function sanitizeDisplayName(raw: unknown, fallbackEmail?: string): string {
  if (typeof raw === 'string') {
    const trimmed = raw.trim().replace(/\s+/g, ' ').slice(0, 24);
    if (trimmed.length >= 2) return trimmed;
  }
  if (fallbackEmail && fallbackEmail.includes('@')) {
    return fallbackEmail.split('@')[0].slice(0, 24);
  }
  return 'Cloud Learner';
}

function sanitizeAvatarKey(raw: unknown): string {
  if (typeof raw === 'string' && VALID_AVATARS.has(raw)) {
    return raw;
  }
  return 'cloud';
}

export default async (req: Request) => {
  const user = await getUser();
  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (req.method === 'GET') {
    const rows = await db.sql<StoredProfileRow>`
      SELECT user_id, display_name, avatar_key, xp, coins, completed_modules_count, progress_json, updated_at
      FROM user_profiles
      WHERE user_id = ${user.id}
      LIMIT 1
    `;
    const row = rows[0];
    if (!row) {
      return Response.json({ profile: null });
    }
    return Response.json({
      profile: {
        userId: row.user_id,
        displayName: row.display_name,
        avatarKey: row.avatar_key,
        xp: row.xp,
        coins: row.coins,
        completedModulesCount: row.completed_modules_count,
        progress: row.progress_json,
        updatedAt: row.updated_at,
      },
    });
  }

  if (req.method === 'PUT') {
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const progress = body.progress;
    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) {
      return Response.json({ error: 'Missing progress payload' }, { status: 400 });
    }

    const progressObj = progress as Record<string, unknown>;
    const xp =
      typeof progressObj.xp === 'number' && Number.isFinite(progressObj.xp) && progressObj.xp >= 0
        ? Math.floor(progressObj.xp)
        : 0;
    const coins =
      typeof progressObj.coins === 'number' &&
      Number.isFinite(progressObj.coins) &&
      progressObj.coins >= 0
        ? Math.floor(progressObj.coins)
        : 0;
    const completedModulesCount = Array.isArray(progressObj.completedModules)
      ? progressObj.completedModules.length
      : 0;

    const displayName = sanitizeDisplayName(body.displayName ?? user.name, user.email);
    const avatarKey = sanitizeAvatarKey(body.avatarKey);
    const progressJsonStr = JSON.stringify(progressObj);

    const rows = await db.sql<StoredProfileRow>`
      INSERT INTO user_profiles (
        user_id,
        display_name,
        avatar_key,
        xp,
        coins,
        completed_modules_count,
        progress_json,
        updated_at
      )
      VALUES (
        ${user.id},
        ${displayName},
        ${avatarKey},
        ${xp},
        ${coins},
        ${completedModulesCount},
        ${progressJsonStr}::jsonb,
        NOW()
      )
      ON CONFLICT (user_id) DO UPDATE SET
        display_name = EXCLUDED.display_name,
        avatar_key = EXCLUDED.avatar_key,
        xp = EXCLUDED.xp,
        coins = EXCLUDED.coins,
        completed_modules_count = EXCLUDED.completed_modules_count,
        progress_json = EXCLUDED.progress_json,
        updated_at = NOW()
      RETURNING user_id, display_name, avatar_key, xp, coins, completed_modules_count, progress_json, updated_at
    `;

    const saved = rows[0];
    return Response.json({
      profile: {
        userId: saved.user_id,
        displayName: saved.display_name,
        avatarKey: saved.avatar_key,
        xp: saved.xp,
        coins: saved.coins,
        completedModulesCount: saved.completed_modules_count,
        progress: saved.progress_json,
        updatedAt: saved.updated_at,
      },
    });
  }

  return new Response('Method not allowed', { status: 405 });
};

export const config: Config = {
  path: '/api/progress',
  method: ['GET', 'PUT'],
};
