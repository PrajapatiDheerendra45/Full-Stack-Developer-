import pool from '../database/connection';
import { Product, CreateProductRequest, CreateVariantRequest, CreateAddOnRequest, ProductWithDetails } from '../types';

export class ProductService {
  async getAllProducts(): Promise<ProductWithDetails[]> {
    const query = `
      SELECT 
        p.*,
        pt.name as product_type_name,
        pt.description as product_type_description,
        json_agg(DISTINCT jsonb_build_object(
          'id', v.id,
          'product_id', v.product_id,
          'sku', v.sku,
          'size', v.size,
          'color', v.color,
          'price', v.price,
          'stock', v.stock,
          'created_at', v.created_at,
          'updated_at', v.updated_at
        )) FILTER (WHERE v.id IS NOT NULL) as variants,
        json_agg(DISTINCT jsonb_build_object(
          'id', a.id,
          'name', a.name,
          'description', a.description,
          'price', a.price,
          'product_type_id', a.product_type_id,
          'created_at', a.created_at,
          'updated_at', a.updated_at
        )) FILTER (WHERE a.id IS NOT NULL) as add_ons
      FROM products p
      LEFT JOIN product_types pt ON p.product_type_id = pt.id
      LEFT JOIN variants v ON p.id = v.product_id
      LEFT JOIN add_ons a ON pt.id = a.product_type_id
      GROUP BY p.id, pt.id
      ORDER BY p.name
    `;
    const result = await pool.query(query);
    return result.rows.map(row => ({
      ...row,
      variants: row.variants || [],
      add_ons: row.add_ons || [],
      product_type: {
        id: row.product_type_id,
        name: row.product_type_name,
        description: row.product_type_description,
        created_at: row.created_at,
        updated_at: row.updated_at
      }
    }));
  }

  async getProductsByType(typeId: number): Promise<ProductWithDetails[]> {
    const query = `
      SELECT 
        p.*,
        pt.name as product_type_name,
        pt.description as product_type_description,
        json_agg(DISTINCT jsonb_build_object(
          'id', v.id,
          'product_id', v.product_id,
          'sku', v.sku,
          'size', v.size,
          'color', v.color,
          'price', v.price,
          'stock', v.stock,
          'created_at', v.created_at,
          'updated_at', v.updated_at
        )) FILTER (WHERE v.id IS NOT NULL) as variants,
        json_agg(DISTINCT jsonb_build_object(
          'id', a.id,
          'name', a.name,
          'description', a.description,
          'price', a.price,
          'product_type_id', a.product_type_id,
          'created_at', a.created_at,
          'updated_at', a.updated_at
        )) FILTER (WHERE a.id IS NOT NULL) as add_ons
      FROM products p
      LEFT JOIN product_types pt ON p.product_type_id = pt.id
      LEFT JOIN variants v ON p.id = v.product_id
      LEFT JOIN add_ons a ON pt.id = a.product_type_id
      WHERE p.product_type_id = $1
      GROUP BY p.id, pt.id
      ORDER BY p.name
    `;
    const result = await pool.query(query, [typeId]);
    return result.rows.map(row => ({
      ...row,
      variants: row.variants || [],
      add_ons: row.add_ons || [],
      product_type: {
        id: row.product_type_id,
        name: row.product_type_name,
        description: row.product_type_description,
        created_at: row.created_at,
        updated_at: row.updated_at
      }
    }));
  }

  async getProductById(id: number): Promise<ProductWithDetails | null> {
    const query = `
      SELECT 
        p.*,
        pt.name as product_type_name,
        pt.description as product_type_description,
        json_agg(DISTINCT jsonb_build_object(
          'id', v.id,
          'product_id', v.product_id,
          'sku', v.sku,
          'size', v.size,
          'color', v.color,
          'price', v.price,
          'stock', v.stock,
          'created_at', v.created_at,
          'updated_at', v.updated_at
        )) FILTER (WHERE v.id IS NOT NULL) as variants,
        json_agg(DISTINCT jsonb_build_object(
          'id', a.id,
          'name', a.name,
          'description', a.description,
          'price', a.price,
          'product_type_id', a.product_type_id,
          'created_at', a.created_at,
          'updated_at', a.updated_at
        )) FILTER (WHERE a.id IS NOT NULL) as add_ons
      FROM products p
      LEFT JOIN product_types pt ON p.product_type_id = pt.id
      LEFT JOIN variants v ON p.id = v.product_id
      LEFT JOIN add_ons a ON pt.id = a.product_type_id
      WHERE p.id = $1
      GROUP BY p.id, pt.id
    `;
    const result = await pool.query(query, [id]);
    if (result.rows.length === 0) return null;
    
    const row = result.rows[0];
    return {
      ...row,
      variants: row.variants || [],
      add_ons: row.add_ons || [],
      product_type: {
        id: row.product_type_id,
        name: row.product_type_name,
        description: row.product_type_description,
        created_at: row.created_at,
        updated_at: row.updated_at
      }
    };
  }

  async createProduct(data: CreateProductRequest): Promise<Product> {
    const query = 'INSERT INTO products (name, description, product_type_id, images) VALUES ($1, $2, $3, $4) RETURNING *';
    const result = await pool.query(query, [data.name, data.description, data.product_type_id, data.images || []]);
    return result.rows[0];
  }

  async createVariant(data: CreateVariantRequest) {
    const query = 'INSERT INTO variants (product_id, sku, size, color, price, stock) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
    const result = await pool.query(query, [data.product_id, data.sku, data.size, data.color, data.price, data.stock]);
    return result.rows[0];
  }

  async createAddOn(data: CreateAddOnRequest) {
    const query = 'INSERT INTO add_ons (name, description, price, product_type_id) VALUES ($1, $2, $3, $4) RETURNING *';
    const result = await pool.query(query, [data.name, data.description, data.price, data.product_type_id]);
    return result.rows[0];
  }

  async updateProduct(id: number, data: Partial<CreateProductRequest>): Promise<Product | null> {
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

    if (data.product_type_id !== undefined) {
      fields.push(`product_type_id = $${paramCount}`);
      values.push(data.product_type_id);
      paramCount++;
    }

    if (data.images !== undefined) {
      fields.push(`images = $${paramCount}`);
      values.push(data.images);
      paramCount++;
    }

    if (fields.length === 0) {
      return this.getProductById(id);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `UPDATE products SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }

  async deleteProduct(id: number): Promise<boolean> {
    const query = 'DELETE FROM products WHERE id = $1';
    const result = await pool.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }
} 