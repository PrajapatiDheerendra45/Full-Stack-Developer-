import pool from './connection';

const seedData = async () => {
  try {
    console.log('Seeding database with sample data...');

    // Insert sample products
    const products = [
      {
        name: 'Margherita Pizza',
        description: 'Classic Italian pizza with tomato sauce, mozzarella, and basil',
        product_type_id: 1, // Food
        images: ['https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400']
      },
      {
        name: 'Pepperoni Pizza',
        description: 'Spicy pepperoni pizza with melted cheese',
        product_type_id: 1, // Food
        images: ['https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400']
      },
      {
        name: 'Classic T-Shirt',
        description: 'Comfortable cotton t-shirt in various colors',
        product_type_id: 2, // Apparel
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400']
      },
      {
        name: 'Denim Jeans',
        description: 'High-quality denim jeans with perfect fit',
        product_type_id: 2, // Apparel
        images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400']
      },
      {
        name: 'Wireless Headphones',
        description: 'Premium wireless headphones with noise cancellation',
        product_type_id: 3, // Electronics
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400']
      },
      {
        name: 'Smartphone',
        description: 'Latest smartphone with advanced features',
        product_type_id: 3, // Electronics
        images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400']
      }
    ];

    for (const product of products) {
      const result = await pool.query(
        'INSERT INTO products (name, description, product_type_id, images) VALUES ($1, $2, $3, $4) RETURNING id',
        [product.name, product.description, product.product_type_id, product.images]
      );
      
      const productId = result.rows[0].id;

      // Add variants based on product type
      if (product.product_type_id === 1) { // Food
        // Pizza variants (sizes)
        await pool.query(
          'INSERT INTO variants (product_id, sku, size, price, stock) VALUES ($1, $2, $3, $4, $5)',
          [productId, `PIZZA-${productId}-S`, 'Small', 12.99, 50]
        );
        await pool.query(
          'INSERT INTO variants (product_id, sku, size, price, stock) VALUES ($1, $2, $3, $4, $5)',
          [productId, `PIZZA-${productId}-M`, 'Medium', 15.99, 50]
        );
        await pool.query(
          'INSERT INTO variants (product_id, sku, size, price, stock) VALUES ($1, $2, $3, $4, $5)',
          [productId, `PIZZA-${productId}-L`, 'Large', 18.99, 50]
        );
      } else if (product.product_type_id === 2) { // Apparel
        // Clothing variants (sizes and colors)
        const sizes = ['XS', 'S', 'M', 'L', 'XL'];
        const colors = ['Black', 'White', 'Blue', 'Red'];
        
        for (const size of sizes) {
          for (const color of colors) {
            await pool.query(
              'INSERT INTO variants (product_id, sku, size, color, price, stock) VALUES ($1, $2, $3, $4, $5, $6)',
              [productId, `APPAREL-${productId}-${size}-${color}`, size, color, 29.99, 20]
            );
          }
        }
      } else if (product.product_type_id === 3) { // Electronics
        // Electronics variants (colors)
        const colors = ['Black', 'White', 'Silver'];
        
        for (const color of colors) {
          await pool.query(
            'INSERT INTO variants (product_id, sku, color, price, stock) VALUES ($1, $2, $3, $4, $5)',
            [productId, `ELECTRONICS-${productId}-${color}`, color, 199.99, 15]
          );
        }
      }
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await pool.end();
  }
};

// Run the seed function
seedData(); 