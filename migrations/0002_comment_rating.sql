-- Optional reader score (0–10, one decimal) on each comment
ALTER TABLE comments ADD COLUMN rating REAL;
