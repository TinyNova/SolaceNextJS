CREATE EXTENSION IF NOT EXISTS pg_trgm;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS advocates_firstname_trgm_idx ON advocates USING gin (first_name gin_trgm_ops);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS advocates_lastname_trgm_idx ON advocates USING gin (last_name gin_trgm_ops);
