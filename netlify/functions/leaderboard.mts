import type { Config } from '@netlify/functions';
import { getDatabase } from '@netlify/database';

const db = getDatabase();

interface LeaderboardRow {
  user_id: string;
  display_name: string;
  avatar_key: string;
  xp: number;
  completed_modules_count: number;
}

export default async (req: Request) => {
  if (req.method !== 'GET') {
    return new Response('Method not allowed', { status: 405 });
  }

  const rows = await db.sql<LeaderboardRow>`
    SELECT user_id, display_name, avatar_key, xp, completed_modules_count
    FROM user_profiles
    ORDER BY xp DESC, completed_modules_count DESC, updated_at ASC
    LIMIT 25
  `;

  const entries = rows.map((row, index) => ({
    rank: index + 1,
    userId: row.user_id,
    displayName: row.display_name,
    avatarKey: row.avatar_key,
    xp: row.xp,
    completedModulesCount: row.completed_modules_count,
  }));

  return Response.json(
    { entries },
    {
      headers: {
        'Cache-Control': 'public, max-age=15, stale-while-revalidate=30',
      },
    }
  );
};

export const config: Config = {
  path: '/api/leaderboard',
  method: ['GET'],
};
