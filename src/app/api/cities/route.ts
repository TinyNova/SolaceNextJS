import { cities } from '@/db/schema';
import db from '../../../db';
import { getCache, setCache } from '@/lib/cache';

export async function GET(request: Request) {
  const cached = getCache('cities');
  if (cached) {
    return Response.json({ data: cached });
  }

  const data = await db.select().from(cities);
  setCache('cities', data);
  return Response.json({ data });
}
