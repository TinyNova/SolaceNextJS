import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import {
  specialties,
  cities,
  degrees,
  advocates,
  advocateSpecialties,
  advocateRelations,
  advocateSpecialtyRelations,
  specialtyRelations,
} from './schema';

// Use globalThis to persist the client across hot reloads in dev
// otherwise I ran into issues "PostgresError: sorry, too many clients already"
const globalForDb = globalThis as unknown as {
  pgClient?: ReturnType<typeof postgres>;
  db?: ReturnType<typeof drizzle>;
};

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

const pgClient =
  globalForDb.pgClient ??
  postgres(process.env.DATABASE_URL, {
    max: 5,
    idle_timeout: 20,
  });

const db =
  globalForDb.db ??
  drizzle(pgClient, {
    schema: {
      specialties,
      cities,
      degrees,
      advocates,
      advocateSpecialties,
      advocateRelations,
      advocateSpecialtyRelations,
      specialtyRelations,
    },
  });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.pgClient = pgClient;
  globalForDb.db = db;
}

export default db;
