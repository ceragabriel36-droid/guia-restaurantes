import type {
  CreateProductInput,
  Product,
  SqlExecutor,
  UpdateProductInput,
} from './product.model.js';

export class ProductsRepository {
  constructor(private readonly db: SqlExecutor) {}

  async list(): Promise<Product[]> {
    const result = await this.db.query<Product>(
      `SELECT id, category_id, restaurant_id, name, price, is_available, created_at
       FROM products
       ORDER BY id ASC`
    );
    return result.rows;
  }

  async findById(id: number): Promise<Product | null> {
    const result = await this.db.query<Product>(
      `SELECT id, category_id, restaurant_id, name, price, is_available, created_at
       FROM products
       WHERE id = $1`,
      [id]
    );
    return result.rows[0] ?? null;
  }

  async create(input: CreateProductInput): Promise<Product> {
    const isAvailable = input.is_available ?? true;
    const result = await this.db.query<Product>(
      `INSERT INTO products (category_id, restaurant_id, name, price, is_available)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, category_id, restaurant_id, name, price, is_available, created_at`,
      [
        input.category_id,
        input.restaurant_id,
        input.name.trim(),
        input.price,
        isAvailable,
      ]
    );
    return result.rows[0];
  }

  async update(id: number, input: UpdateProductInput): Promise<Product | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (input.category_id !== undefined) {
      fields.push(category_id = $${idx++});
      values.push(input.category_id);
    }
    if (input.restaurant_id !== undefined) {
      fields.push(``restaurant_id = $${idx++}``);
      values.push(input.restaurant_id);
    }
    if (input.name !== undefined) {
      fields.push(name = $${idx++});
      values.push(input.name.trim());
    }
    if (input.price !== undefined) {
      fields.push(price = $${idx++});
      values.push(input.price);
    }
    if (input.is_available !== undefined) {
      fields.push(is_available = $${idx++});
      values.push(input.is_available);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);
    const result = await this.db.query<Product>(
      `UPDATE products
       SET ${fields.join(', ')}
       WHERE id = $${idx}
       RETURNING id, category_id, restaurant_id, name, price, is_available, created_at`,
      values
    );
    return result.rows[0] ?? null;
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.db.query(
      `DELETE FROM products
       WHERE id = $1
       RETURNING id`,
      [id]
    );
    return (result.rowCount ?? result.rows.length) > 0;
  }
}
