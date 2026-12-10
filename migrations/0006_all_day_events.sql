-- Existing slots remain timed. All-day events retain valid fallback clock bounds
-- so the original time_slots constraint and older Worker reads remain compatible.
ALTER TABLE time_slots ADD COLUMN all_day INTEGER NOT NULL DEFAULT 0
  CHECK (all_day IN (0, 1));
