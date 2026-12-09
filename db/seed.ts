// Datos de prueba (historia H10.3). Ejecuta: npm run seed
//
// Genera 10.000 registros de prueba en SaborYa usando generate_series en Postgres.
// El script es reproducible: trunca y reinicia identidades antes de insertar.

import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL en el entorno.');
  process.exit(1);
}

const TOTAL = 10_000;
const CATEGORIES_COUNT = 20;
const RESTAURANTS_COUNT = 80;
const PRODUCTS_COUNT = 900;
const ORDERS_COUNT = 2_000;
const ORDER_ITEMS_COUNT =
  TOTAL - (CATEGORIES_COUNT + RESTAURANTS_COUNT + PRODUCTS_COUNT + ORDERS_COUNT);

const client = new pg.Client({ connectionString: url });

try {
  await client.connect();
  await client.query(
    'TRUNCATE TABLE order_items, orders, products, restaurants, categories RESTART IDENTITY CASCADE'
  );

  await client.query(
    `
    INSERT INTO categories (name, slug)
    SELECT
      'Categoría ' || g::text,
      'categoria-' || g::text
    FROM generate_series(1, $1) AS g
  `,
    [CATEGORIES_COUNT]
  );

  await client.query(
    `
    INSERT INTO restaurants (name, address, phone, is_active)
    SELECT
      'SaborYa ' || g::text,
      (ARRAY['Caracas', 'Altamira', 'Las Mercedes', 'El Paraíso', 'Los Naranjos'])[1 + (g % 5)]
        || ' Av. Principal #' || g::text,
      '+58-412-' || LPAD((1000000 + g)::text, 7, '0'),
      (g % 10) <> 0
    FROM generate_series(1, $1) AS g
  `,
    [RESTAURANTS_COUNT]
  );

  await client.query(
    `
    INSERT INTO products (category_id, restaurant_id, name, price, is_available)
    SELECT
      1 + (g % $1),
      1 + (g % $2),
      'Plato ' || g::text,
      ROUND((5 + (g % 45) + ((g % 100) / 100.0))::numeric, 2),
      (g % 7) <> 0
    FROM generate_series(1, $3) AS g
  `,
    [CATEGORIES_COUNT, RESTAURANTS_COUNT, PRODUCTS_COUNT]
  );

  await client.query(
    `
    INSERT INTO orders (customer_name, status, total_amount)
    SELECT
      'Cliente ' || g::text,
      (ARRAY['pending', 'preparing', 'delivered', 'cancelled'])[1 + (g % 4)],
      ROUND((10 + (g % 90) + ((g % 100) / 100.0))::numeric, 2)
    FROM generate_series(1, $1) AS g
  `,
    [ORDERS_COUNT]
  );

  await client.query(
    `
    INSERT INTO order_items (order_id, product_id, quantity, unit_price)
    SELECT
      1 + (g % $1),
      1 + (g % $2),
      1 + (g % 4),
      ROUND((5 + (g % 45) + ((g % 100) / 100.0))::numeric, 2)
    FROM generate_series(1, $3) AS g
  `,
    [ORDERS_COUNT, PRODUCTS_COUNT, ORDER_ITEMS_COUNT]
  );

  await client.query(`
    UPDATE orders AS o
    SET total_amount = COALESCE(sub.total, 0)
    FROM (
      SELECT order_id, ROUND(SUM(quantity * unit_price)::numeric, 2) AS total
      FROM order_items
      GROUP BY order_id
    ) AS sub
    WHERE o.id = sub.order_id
  `);

  await client.query('COMMIT');
  console.log(
    
  );
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}