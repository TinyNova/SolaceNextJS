import { relations, sql } from 'drizzle-orm';
import {
  pgTable,
  integer,
  varchar,
  serial,
  timestamp,
  bigint,
} from 'drizzle-orm/pg-core';

export const specialties = pgTable('specialties', {
  id: integer('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
});

export const cities = pgTable('cities', {
  id: integer('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
});

export const degrees = pgTable('degrees', {
  id: integer('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
});

export const advocates = pgTable('advocates', {
  id: serial('id').primaryKey(),
  // Migration file creates a gin index for fast ILIKE queries firstName and lastName
  firstName: varchar('first_name', { length: 255 }).notNull(),
  lastName: varchar('last_name', { length: 255 }).notNull(),
  cityId: integer('city_id')
    .notNull()
    .references(() => cities.id),
  degreeId: integer('degree_id')
    .notNull()
    .references(() => degrees.id),
  yearsOfExperience: integer('years_of_experience').notNull(),
  phoneNumber: bigint('phone_number', { mode: 'number' }).notNull(),
  createdAt: timestamp('created_at').default(sql`CURRENT_TIMESTAMP`),
});

export const advocateSpecialties = pgTable('advocate_specialties', {
  advocateId: integer('advocate_id')
    .notNull()
    .references(() => advocates.id),
  specialtyId: integer('specialty_id')
    .notNull()
    .references(() => specialties.id),
});

export const advocateRelations = relations(advocates, ({ many, one }) => ({
  advocateSpecialties: many(advocateSpecialties),
  city: one(cities, {
    fields: [advocates.cityId],
    references: [cities.id],
  }),
  degree: one(degrees, {
    fields: [advocates.degreeId],
    references: [degrees.id],
  }),
}));

export const specialtyRelations = relations(specialties, ({ many }) => ({
  advocateSpecialties: many(advocateSpecialties),
}));

export const advocateSpecialtyRelations = relations(
  advocateSpecialties,
  ({ one }) => ({
    advocate: one(advocates, {
      fields: [advocateSpecialties.advocateId],
      references: [advocates.id],
    }),
    specialty: one(specialties, {
      fields: [advocateSpecialties.specialtyId],
      references: [specialties.id],
    }),
  })
);
