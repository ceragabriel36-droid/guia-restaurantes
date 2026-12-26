import type {
  CreateProductInput,
  Product,
  SqlExecutor,
  UpdateProductInput,
} from './product.model.ts';

const PRODUCT_COLUMNS =
  'id, category_id, restaurant_id, name, price, is_available, created_at';

export class ProductsRepository {
  private readonly db: SqlExecutor;

  constructor(db: SqlExecutor) {
    this.db = db;
  }

  async list() {
    const result = await this.db.query(
      `SELECT ${PRODUCT_COLUMNS}
       FROM products
       ORDER BY id ASC`
    );
    return result.rows as unknown as Product[];
  }

  async findById(id: number) {
    const result = await this.db.query(
      `SELECT ${PRODUCT_COLUMNS}
       FROM products
       WHERE id = $1`,
      [id]
    );
    const rows = result.rows as unknown as Product[];
    return rows[0] ?? null;
  }

  async create(input: CreateProductInput) {
    const isAvailable = input.is_available ?? true;
    const result = await this.db.query(
      `INSERT INTO products (category_id, restaurant_id, name, price, is_available)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING ${PRODUCT_COLUMNS}`,
      [
        input.category_id,
        input.restaurant_id,
        input.name.trim(),
        input.price,
        isAvailable,
      ]
    );
    const rows = result.rows as unknown as Product[];
    if (!rows[0]) {
      throw new Error('No se pudo crear el producto.');
    }
    return rows[0];
  }

  async update(id: number, input: UpdateProductInput) {
    const fields: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (input.category_id !== undefined) {
      fields.push('category_id = $${idx++}');
      values.push(input.category_id);
    }
    if (input.restaurant_id !== undefined) {
      fields.push('restaurant_id = $${idx++}');
      values.push(input.restaurant_id);
    }
    if (input.name !== undefined) {
      fields.push('name = $${idx++}');
      values.push(input.name.trim());
    }
    if (input.price !== undefined) {
      fields.push(`price = $${idx++}`);
      values.push(input.price);
    }
    if (input.is_available !== undefined) {
      fields.push(`is_available = $${idx++}`);
      values.push(input.is_available);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);
    const result = await this.db.query(
      `UPDATE products
       SET ${fields.join(', ')}
       WHERE id = $${idx}
       RETURNING ${PRODUCT_COLUMNS}`,
      values
    );
    const rows = result.rows as unknown as Product[];
    return rows[0] ?? null;
  }

  async remove(id: number) {
    const result = await this.db.query(
      `DELETE FROM products
       WHERE id = $1
       RETURNING id`,
      [id]
    );
    const count = result.rowCount ?? result.rows.length;
    return count > 0;
  }
}