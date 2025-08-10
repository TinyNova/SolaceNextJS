import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import {
  advocateSpecialties,
  degrees,
  cities,
  specialties,
  advocates,
} from '../schema';
import {
  specialtiesData,
  citiesData,
  degreesData,
  advocateData,
  advocateSpecialtiesData,
} from './advocates';

const queryClient = postgres(process.env.DATABASE_URL ?? '');
const db = drizzle(queryClient);

async function seed() {
  await db.delete(advocateSpecialties);
  await db.delete(specialties);
  await db.delete(advocates);
  await db.delete(specialties);
  await db.delete(cities);
  await db.insert(cities).values(citiesData);
  await db.insert(degrees).values(degreesData);
  await db.insert(advocates).values(advocateData);
  await db.insert(specialties).values(specialtiesData);
  await db.insert(advocateSpecialties).values(advocateSpecialtiesData);
  console.log('Seed complete');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
