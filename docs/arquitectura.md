# Arquitectura del Proyecto — SaborYa

## Principio de Screaming Architecture
La estructura de src/ organiza el código por funcionalidad del dominio en lugar de agruparlo únicamente por capas técnicas genéricas:

- src/products/ — Gestión y API REST del recurso principal de productos (product.model.ts, products.repository.ts, products.routes.ts, products.integration.test.ts).
- src/categories/ — Definición de tipos del dominio de categorías (category.model.ts).
- src/restaurants/ — Definición de tipos del dominio de restaurantes (restaurant.model.ts).
- src/orders/ — Definición de tipos del dominio de órdenes (order.model.ts).
- src/order-items/ — Definición de tipos del dominio de ítems de orden (order-item.model.ts).
- src/shared/ — Estructuras de datos y algoritmos compartidos (structures/, algorithms/).

## Persistencia y Datos
- Motor: PostgreSQL (db/migrations/ y db/seed.ts con generate_series para 10.000 registros).
- Pruebas: Vitest (npm test / npx vitest run) y Playwright para flujos de extremo a extremo.
