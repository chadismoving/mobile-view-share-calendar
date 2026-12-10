-- Preserve the existing palette CHECK and all calendar/child rows. The layout
-- column distinguishes the new designs while keeping a classic palette fallback.
ALTER TABLE calendars ADD COLUMN layout TEXT NOT NULL DEFAULT 'classic'
  CHECK (layout IN ('classic', 'editorial', 'notebook', 'poster'));
