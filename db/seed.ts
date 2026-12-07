// Datos de prueba reproducibles para LumenStudio (10.000 registros)
// Ejecuta: npm run seed
import pg from 'pg';

const TOTAL_RECORDS = 10_000;
const url = process.env.DATABASE_URL;

if (url === undefined || url === '') {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');
  await client.query('TRUNCATE photo_tags, photo_filters, photos, filters, tags, categories RESTART IDENTITY CASCADE');

  await client.query(
    "INSERT INTO categories (name) VALUES ('Retratos'), ('Paisajes'), ('Arquitectura'), ('Urbano') ON CONFLICT (name) DO NOTHING"
  );

  await client.query(
    "INSERT INTO filters (name, css_rule, intensity_default) VALUES ('Vintage', 'sepia(0.45) contrast(1.08)', 75), ('Blanco y Negro', 'grayscale(1) contrast(1.15)', 100), ('Calido', 'saturate(1.3) brightness(1.04)', 65), ('Frio', 'hue-rotate(15deg) saturate(1.1)', 60) ON CONFLICT (name) DO NOTHING"
  );

  await client.query(
    "INSERT INTO tags (name) VALUES ('luz-natural'), ('minimal'), ('nocturna'), ('viaje'), ('detalle'), ('color') ON CONFLICT (name) DO NOTHING"
  );

  await client.query(
    `INSERT INTO photos (title, description, image_url, category_id, created_at)
     SELECT
       'Captura Lumen #' || n,
       'Fotografia de prueba #' || n || ' para galeria y filtros',
       'https://picsum.photos/seed/lumen-' || n || '/800/600',
       ((n - 1) % 4) + 1,
       now() - (n || ' seconds')::interval
     FROM generate_series(1, ${TOTAL_RECORDS}) AS n`
  );

  await client.query(
    `INSERT INTO photo_filters (photo_id, filter_id, intensity)
     SELECT n, ((n - 1) % 4) + 1, 75
     FROM generate_series(1, ${TOTAL_RECORDS}) AS n`
  );

  await client.query(
    `INSERT INTO photo_tags (photo_id, tag_id)
     SELECT n, ((n - 1) % 6) + 1
     FROM generate_series(1, ${TOTAL_RECORDS}) AS n`
  );

  await client.query('COMMIT');
  console.log(`Listo: ${TOTAL_RECORDS} registros generados en photos, photo_filters y photo_tags.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
} finally {
  await client.end();
}
