INSERT INTO stories (id, slug, title, author, kind, status, language, tags, synopsis, cover_url, is_published, sort_order)
VALUES (
  'aathi',
  'aathi',
  'Aathi',
  'Winter',
  'novel',
  'Ongoing',
  'English',
  ARRAY['Horror', 'Folk Horror', 'Ongoing'],
  'A Chennai forensic pathologist returns to her Cauvery-delta village for her grandmother''s funeral with her eight-year-old daughter, and discovers that the women of her family have been feeding a drowned midwife-goddess their own daughters for three hundred years. She has seven days to break the pact before her daughter is put down the well.',
  '/assets/aathi-cover.jpg',
  true,
  2
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  status = EXCLUDED.status,
  tags = EXCLUDED.tags,
  synopsis = EXCLUDED.synopsis,
  cover_url = EXCLUDED.cover_url,
  is_published = EXCLUDED.is_published,
  sort_order = EXCLUDED.sort_order;
