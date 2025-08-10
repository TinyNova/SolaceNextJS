import db from '../../../db';
import { schema } from '../../../db/schema';
import { advocateData } from '../../../db/seed/advocates';

export async function POST() {
  const records = await db
    .insert(schema.advocates)
    .values(advocateData)
    .returning();

  return Response.json({ advocates: records });
}
