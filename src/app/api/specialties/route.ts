import { specialties } from '@/db/schema';
import db from '../../../db';
import { getCache, setCache } from '@/lib/cache';

export async function GET(request: Request) {
  const cached = getCache('specialties');
  if (cached) {
    return Response.json({ data: cached });
  }

  const data = await db.select().from(specialties);
  setCache('specialties', data);
  return Response.json({ data });
}
