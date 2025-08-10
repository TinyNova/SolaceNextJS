import db from '../../../db';
import { getCache, setCache } from '@/lib/cache';

export async function GET(request: Request) {
  const cached = getCache('degrees');
  if (cached) {
    return Response.json({ data: cached });
  }

  const data = await db.query.degrees.findMany();
  setCache('degrees', data);
  return Response.json({ data });
}
