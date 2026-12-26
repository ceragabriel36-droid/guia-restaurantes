import { describe, expect, it } from 'vitest';
import type { Product, QueryResultLike, SqlExecutor } from './product.model.js';
import { handleProductsRequest } from './products.routes.js';

function createInMemorySqlExecutor(): SqlExecutor {
    let nextId = 1;
    const rows: Product[] = [];

    return {
        async query<T = Record<string, unknown>>(
            sql: string,
            params: unknown[] = []
        ): Promise<QueryResultLike<T>> {
            const normalized = sql.replace(/\s+/g, ' ').trim().toUpperCase();

            if (normalized.startsWith('SELECT ID, CATEGORY_ID')) {
                return { rows: [...rows] as unknown as T[], rowCount: rows.length };
            }

            if (normalized.startsWith('SELECT ID, CATEGORY_ID') && normalized.includes('WHERE ID = $1')) {
                const id = Number(params[0]);
                const found = rows.filter((r) => r.id === id);
                return { rows: found as unknown as T[], rowCount: found.length };
            }

            if (normalized.startsWith('INSERT INTO PRODUCTS')) {
                const created: Product = {
                    id: nextId++,
                    category_id: Number(params[0]),
                    restaurant_id: Number(params[1]),
                    name: String(params[2]),
                    price: Number(params[3]),
                    is_available: Boolean(params[4]),
                    created_at: new Date().toISOString(),
                };
                rows.push(created);
                return { rows: [created] as unknown as T[], rowCount: 1 };
            }

            if (normalized.startsWith('UPDATE PRODUCTS')) {
                const id = Number(params[params.length - 1]);
                const idx = rows.findIndex((r) => r.id === id);
                if (idx === -1) {
                    return { rows: [] as unknown as T[], rowCount: 0 };
                }
                const current = { ...rows[idx] };
                const setClause = sql.split(/SET/i)[1].split(/WHERE/i)[0];
                const assignments = setClause.split(',').map((s) => s.trim());

                for (const assign of assignments) {
                    const [colRaw, placeholder] = assign.split('=').map((s) => s.trim());
                    const col = colRaw.toLowerCase();
                    const paramIndex = Number(placeholder.replace('$', '')) - 1;
                    const val = params[paramIndex];

                    if (col === 'category_id') current.category_id = Number(val);
                    if (col === 'restaurant_id') current.restaurant_id = Number(val);
                    if (col === 'name') current.name = String(val);
                    if (col === 'price') current.price = Number(val);
                    if (col === 'is_available') current.is_available = Boolean(val);
                }

                rows[idx] = current;
                return { rows: [current] as unknown as T[], rowCount: 1 };
            }

            if (normalized.startsWith('DELETE FROM PRODUCTS')) {
                const id = Number(params[0]);
                const idx = rows.findIndex((r) => r.id === id);
                if (idx === -1) {
                    return { rows: [] as unknown as T[], rowCount: 0 };
                }
                const [removed] = rows.splice(idx, 1);
                return { rows: [{ id: removed.id }] as unknown as T[], rowCount: 1 };
            }

            return { rows: [] as unknown as T[], rowCount: 0 };
        },
    };
}

describe('Integraci�n API REST /products (H5.1)', () => {
    it('crea, lista, consulta por id, edita y borra un producto', async () => {
        const db = createInMemorySqlExecutor();

        const createdRes = await handleProductsRequest(db, {
            method: 'POST',
            path: '/products',
            body: {
                category_id: 1,
                restaurant_id: 2,
                name: 'Arepa Reina Pepiada',
                price: 5.5,
            },
        });
        expect(createdRes.status).toBe(201);
        const created = createdRes.data as Product;
        expect(created.id).toBe(1);
        expect(created.name).toBe('Arepa Reina Pepiada');

        const listRes = await handleProductsRequest(db, {
            method: 'GET',
            path: '/products',
        });
        expect(listRes.status).toBe(200);
        expect((listRes.data as Product[]).length).toBe(1);

        const detailRes = await handleProductsRequest(db, {
            method: 'GET',
            path: `/products/${created.id}`,
        });
        expect(detailRes.status).toBe(200);
        expect((detailRes.data as Product).price).toBe(5.5);

        const patchRes = await handleProductsRequest(db, {
            method: 'PATCH',
            path: `/products/${created.id}`,
            body: { price: 6.25, is_available: false },
        });
        expect(patchRes.status).toBe(200);
        expect((patchRes.data as Product).price).toBe(6.25);
        expect((patchRes.data as Product).is_available).toBe(false);

        const deleteRes = await handleProductsRequest(db, {
            method: 'DELETE',
            path: `/products/${created.id}`,
        });
        expect(deleteRes.status).toBe(200);

        const notFoundRes = await handleProductsRequest(db, {
            method: 'GET',
            path: `/products/${created.id}`,
        });
        expect(notFoundRes.status).toBe(404);
    });

    it('rechaza payloads inv�lidos con 400', async () => {
        const db = createInMemorySqlExecutor();

        const badRes = await handleProductsRequest(db, {
            method: 'POST',
            path: '/products',
            body: { category_id: 1, restaurant_id: 1, name: '', price: -2 },
        });
        expect(badRes.status).toBe(400);
    });
});
