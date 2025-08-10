import pool from '../database/connection';
import { ProductType, CreateProductTypeRequest } from '../types';

export class ProductTypeService {
  async getAllProductTypes(): Promise<ProductType[]> {
    const query = 'SELECT * FROM product_types ORDER BY name';
    const result = await pool.query(query);
    return result.rows;
  }

  async getProductTypeById(id: number): Promise<ProductType | null> {
    const query = 'SELECT * FROM product_types WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  async createProductType(data: CreateProductTypeRequest): Promise<ProductType> {
    const query = 'INSERT INTO product_types (name, description) VALUES ($1, $2) RETURNING *';
    const result = await pool.query(query, [data.name, data.description]);
    return result.rows[0];
  }

  async updateProductType(id: number, data: Partial<CreateProductTypeRequest>): Promise<ProductType | null> {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (data.name !== undefined) {
      fields.push(`name = $${paramCount}`);
      values.push(data.name);
      paramCount++;
    }

    if (data.description !== undefined) {
      fields.push(`description = $${paramCount}`);
      values.push(data.description);
      paramCount++;
    }

    if (fields.length === 0) {
      return this.getProductTypeById(id);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `UPDATE product_types SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }

  async deleteProductType(id: number): Promise<boolean> {
    const query = 'DELETE FROM product_types WHERE id = $1';
    const result = await pool.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }
} 