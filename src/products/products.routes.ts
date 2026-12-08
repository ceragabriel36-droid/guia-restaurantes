import type {
  CreateProductInput,
  SqlExecutor,
  UpdateProductInput,
} from './product.model.js';
import { ProductsRepository } from './products.repository.js';

export interface ApiRequest {
  method: string;
  path: string;
  body?: unknown;
}

export interface ApiResponse<T = unknown> {
  status: number;
  data: T;
}

function parseProductId(path: string): number | null {
  const match = /^\/products\/(\d+)$/.exec(path);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validateCreateBody(body: unknown): { ok: true; value: CreateProductInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Cuerpo de solicitud inválido' };
  }
  const b = body as Record<string, unknown>;
  const categoryId = Number(b.category_id);
  const restaurantId = Number(b.restaurant_id);
  const name = typeof b.name === 'string' ? b.name.trim() : '';
  const price = Number(b.price);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return { ok: false, error: 'category_id debe ser un entero positivo' };
  }
  if (!Number.isInteger(restaurantId) || restaurantId <= 0) {
    return { ok: false, error: 'restaurant_id debe ser un entero positivo' };
  }
  if (!name) {
    return { ok: false, error: 'name es obligatorio' };
  }
  if (!Number.isFinite(price) || price <= 0) {
    return { ok: false, error: 'price debe ser mayor que 0' };
  }

  const isAvailable =
    b.is_available === undefined ? true : Boolean(b.is_available);

  return {
    ok: true,
    value: {
      category_id: categoryId,
      restaurant_id: restaurantId,
      name,
      price,
      is_available: isAvailable,
    },
  };
}

function validateUpdateBody(body: unknown): { ok: true; value: UpdateProductInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Cuerpo de actualización inválido' };
  }
  const b = body as Record<string, unknown>;
  const patch: UpdateProductInput = {};

  if (b.category_id !== undefined) {
    const v = Number(b.category_id);
    if (!Number.isInteger(v) || v <= 0) {
      return { ok: false, error: 'category_id debe ser un entero positivo' };
    }
    patch.category_id = v;
  }
  if (b.restaurant_id !== undefined) {
    const v = Number(b.restaurant_id);
    if (!Number.isInteger(v) || v <= 0) {
      return { ok: false, error: 'restaurant_id debe ser un entero positivo' };
    }
    patch.restaurant_id = v;
  }
  if (b.name !== undefined) {
    if (typeof b.name !== 'string' || !b.name.trim()) {
      return { ok: false, error: 'name no puede estar vacío' };
    }
    patch.name = b.name.trim();
  }
  if (b.price !== undefined) {
    const v = Number(b.price);
    if (!Number.isFinite(v) || v <= 0) {
      return { ok: false, error: 'price debe ser mayor que 0' };
    }
    patch.price = v;
  }
  if (b.is_available !== undefined) {
    patch.is_available = Boolean(b.is_available);
  }

  return { ok: true, value: patch };
}

export async function handleProductsRequest(
  db: SqlExecutor,
  req: ApiRequest
): Promise<ApiResponse> {
  const repo = new ProductsRepository(db);
  const method = req.method.toUpperCase();
  const cleanPath = req.path.split('?')[0];

  if (cleanPath === '/products') {
    if (method === 'GET') {
      const items = await repo.list();
      return { status: 200, data: items };
    }

    if (method === 'POST') {
      const parsed = validateCreateBody(req.body);
      if (!parsed.ok) {
        return { status: 400, data: { message: parsed.error } };
      }
      const created = await repo.create(parsed.value);
      return { status: 201, data: created };
    }

    return { status: 405, data: { message: 'Método no permitido' } };
  }

  const productId = parseProductId(cleanPath);
  if (productId !== null) {
    if (method === 'GET') {
      const item = await repo.findById(productId);
      if (!item) {
        return { status: 404, data: { message: 'Producto no encontrado' } };
      }
      return { status: 200, data: item };
    }

    if (method === 'PUT' || method === 'PATCH') {
      const parsed = validateUpdateBody(req.body);
      if (!parsed.ok) {
        return { status: 400, data: { message: parsed.error } };
      }
      const updated = await repo.update(productId, parsed.value);
      if (!updated) {
        return { status: 404, data: { message: 'Producto no encontrado' } };
      }
      return { status: 200, data: updated };
    }

    if (method === 'DELETE') {
      const deleted = await repo.remove(productId);
      if (!deleted) {
        return { status: 404, data: { message: 'Producto no encontrado' } };
      }
      return { status: 200, data: { deleted: true, id: productId } };
    }

    return { status: 405, data: { message: 'Método no permitido' } };
  }

  return { status: 404, data: { message: 'Ruta no encontrada' } };
}
