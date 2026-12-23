import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';

interface ScoreEntry {
  id: string;
  name: string;
  score: number;
  rank: string;
  createdAt: number;
}

const SEED_SCORES: ScoreEntry[] = [
  { id: 'seed-1', name: 'ZAKIM', score: 19, rank: '10X COMMITTER', createdAt: 1 },
  { id: 'seed-2', name: 'TRPL_BOT', score: 12, rank: 'CODE BUILDER', createdAt: 2 },
  { id: 'seed-3', name: 'GUEST_01', score: 8, rank: 'CODE BUILDER', createdAt: 3 },
];

function computeRank(pts: number): string {
  if (pts >= 22) return 'GITHUB LEGEND';
  if (pts >= 14) return '10X COMMITTER';
  if (pts >= 7) return 'CODE BUILDER';
  return 'ROOKIE HUNTER';
}

async function fetchTopScores(): Promise<ScoreEntry[]> {
  const store = getStore({ name: 'zakim-vault-scores', consistency: 'strong' });
  const { blobs } = await store.list({ prefix: 'scores/' });

  const entries = await Promise.all(
    blobs.map(async (b) => {
      try {
        const data = (await store.get(b.key, { type: 'json', consistency: 'strong' })) as ScoreEntry | null;
        return data;
      } catch {
        return null;
      }
    })
  );

  const valid = entries.filter(
    (e): e is ScoreEntry =>
      e !== null && typeof e.name === 'string' && typeof e.score === 'number'
  );

  const combined = [...valid, ...SEED_SCORES];
  combined.sort((a, b) => b.score - a.score || a.createdAt - b.createdAt);

  return combined.slice(0, 6);
}

export default async (req: Request) => {
  try {
    if (req.method === 'GET') {
      const leaderboard = await fetchTopScores();
      return Response.json(
        { leaderboard },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (req.method === 'POST') {
      const body = (await req.json().catch(() => null)) as {
        name?: unknown;
        score?: unknown;
      } | null;

      if (!body || typeof body.name !== 'string' || typeof body.score !== 'number') {
        return Response.json({ error: 'Invalid payload' }, { status: 400 });
      }

      const cleanedName = body.name
        .replace(/[^a-zA-Z0-9 _.-]/g, '')
        .trim()
        .slice(0, 14)
        .toUpperCase();

      const safeScore = Math.floor(body.score);
      if (!cleanedName || safeScore < 1 || safeScore > 500) {
        return Response.json({ error: 'Invalid name or score' }, { status: 400 });
      }

      const now = Date.now();
      const id = `${now}-${Math.random().toString(36).slice(2, 8)}`;
      const entry: ScoreEntry = {
        id,
        name: cleanedName,
        score: safeScore,
        rank: computeRank(safeScore),
        createdAt: now,
      };

      const store = getStore({ name: 'zakim-vault-scores', consistency: 'strong' });
      await store.setJSON(`scores/${id}`, entry);

      const leaderboard = await fetchTopScores();
      return Response.json(
        { entry, leaderboard },
        { status: 201, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  } catch (err) {
    console.error('vault-leaderboard error:', err);
    return Response.json({ error: 'Failed to access leaderboard' }, { status: 500 });
  }
};

export const config: Config = {
  path: '/api/vault-leaderboard',
  method: ['GET', 'POST'],
};
