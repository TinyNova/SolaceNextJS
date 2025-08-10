import db from '../../../db';
import { advocates, advocateSpecialties } from '../../../db/schema';
import { ilike, gte, count, and, inArray } from 'drizzle-orm';
import { z } from 'zod';

const querySchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  yearsOfExperience: z.coerce.number().int().optional(),
  specialtyIds: z.array(z.coerce.number()).optional(),
  cityIds: z.array(z.coerce.number()).optional(),
  degreeIds: z.array(z.coerce.number()).optional(),
  offset: z.coerce.number().int().default(0),
  limit: z.coerce.number().int().default(10),
});

interface TotalCountRow {
  count: number | string;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const params = Object.fromEntries(url.searchParams.entries());

  const parseResult = querySchema.safeParse({
    ...params,
    specialtyIds: url.searchParams.getAll('specialtyIds').map(Number),
    cityIds: url.searchParams.getAll('cityIds').map(Number),
    degreeIds: url.searchParams.getAll('degreeIds').map(Number),
  });

  if (!parseResult.success) {
    return new Response(JSON.stringify({ error: parseResult.error.issues }), {
      status: 400,
    });
  }

  const {
    firstName,
    lastName,
    yearsOfExperience,
    specialtyIds = [],
    cityIds = [],
    degreeIds = [],
    offset,
    limit,
  } = parseResult.data;

  const whereClauses = [
    ...(firstName ? [ilike(advocates.firstName, `%${firstName.trim()}%`)] : []),
    ...(lastName ? [ilike(advocates.lastName, `%${lastName.trim()}%`)] : []),
    ...(typeof yearsOfExperience === 'number'
      ? [gte(advocates.yearsOfExperience, yearsOfExperience)]
      : []),
    ...(cityIds.length ? [inArray(advocates.cityId, cityIds)] : []),
    ...(degreeIds.length ? [inArray(advocates.degreeId, degreeIds)] : []),
    ...(specialtyIds.length
      ? [
          inArray(
            advocates.id,
            db
              .select({ advocateId: advocateSpecialties.advocateId })
              .from(advocateSpecialties)
              .where(inArray(advocateSpecialties.specialtyId, specialtyIds))
          ),
        ]
      : []),
  ];

  const where = whereClauses.length ? and(...whereClauses) : undefined;

  const total: number = await db
    .select({ count: count() })
    .from(advocates)
    .where(where)
    .then((rows: TotalCountRow[]) => Number(rows[0]?.count || 0));

  // Get paginated data with all filters
  const advocatesData = await db.query.advocates.findMany({
    where,
    with: {
      city: true,
      degree: true,
      advocateSpecialties: {
        with: {
          specialty: true,
        },
      },
    },
    limit,
    offset,
  });

  const data = advocatesData.map((advocate: any) => {
    const { advocateSpecialties, ...rest } = advocate;
    return {
      ...rest,
      specialties: (advocateSpecialties ?? []).map((as: any) => ({
        id: as.specialty.id,
        name: as.specialty.name,
      })),
    };
  });

  return Response.json({ data, total, offset, limit });
}
