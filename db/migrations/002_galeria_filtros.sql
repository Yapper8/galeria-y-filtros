-- Migración 002: Modelo de datos de LumenStudio (Galería con filtros de fotos)

DROP TABLE IF EXISTS tasks;

CREATE TABLE categories (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE CHECK (char_length(name) BETWEEN 1 AND 80)
);

CREATE TABLE photos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 150),
  description text CHECK (description IS NULL OR char_length(description) <= 500),
  image_url text NOT NULL,
  category_id integer NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE filters (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE CHECK (char_length(name) BETWEEN 1 AND 100),
  css_rule text NOT NULL CHECK (char_length(css_rule) BETWEEN 1 AND 200),
  intensity_default integer NOT NULL DEFAULT 100 CHECK (intensity_default BETWEEN 0 AND 100)
);

CREATE TABLE photo_filters (
  photo_id integer NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  filter_id integer NOT NULL REFERENCES filters(id) ON DELETE CASCADE,
  intensity integer NOT NULL DEFAULT 100 CHECK (intensity BETWEEN 0 AND 100),
  applied_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (photo_id, filter_id)
);

CREATE INDEX idx_photos_category_id ON photos(category_id);
CREATE INDEX idx_photos_created_at ON photos(created_at DESC);
