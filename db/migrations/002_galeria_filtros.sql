-- Migracion 002: Esquema relacional de LumenStudio (6 tablas y relaciones muchos a muchos)
DROP TABLE IF EXISTS tasks;

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE CHECK (char_length(trim(name)) > 0)
);

CREATE TABLE IF NOT EXISTS photos (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL CHECK (char_length(trim(title)) > 0),
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL CHECK (char_length(trim(image_url)) > 0),
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS filters (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE CHECK (char_length(trim(name)) > 0),
  css_rule TEXT NOT NULL CHECK (char_length(trim(css_rule)) > 0),
  intensity_default INTEGER NOT NULL DEFAULT 100 CHECK (intensity_default >= 0 AND intensity_default <= 100)
);

CREATE TABLE IF NOT EXISTS photo_filters (
  photo_id INTEGER NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  filter_id INTEGER NOT NULL REFERENCES filters(id) ON DELETE CASCADE,
  intensity INTEGER NOT NULL DEFAULT 100 CHECK (intensity >= 0 AND intensity <= 100),
  applied_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (photo_id, filter_id)
);

CREATE TABLE IF NOT EXISTS tags (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE CHECK (char_length(trim(name)) > 0)
);

CREATE TABLE IF NOT EXISTS photo_tags (
  photo_id INTEGER NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (photo_id, tag_id)
);

CREATE INDEX IF NOT EXISTS idx_photos_category_id ON photos(category_id);
CREATE INDEX IF NOT EXISTS idx_photos_created_at ON photos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_photo_filters_filter_id ON photo_filters(filter_id);
CREATE INDEX IF NOT EXISTS idx_photo_tags_tag_id ON photo_tags(tag_id);
