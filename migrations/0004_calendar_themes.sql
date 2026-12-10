ALTER TABLE calendars ADD COLUMN theme TEXT NOT NULL DEFAULT 'daylight'
  CHECK (theme IN ('daylight', 'rose', 'coastal'));
