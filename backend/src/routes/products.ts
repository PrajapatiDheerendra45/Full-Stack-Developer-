import { Router } from 'express';
import { ProductService } from '../services/productService';
import { CreateProductRequest, CreateVariantRequest, CreateAddOnRequest } from '../types';

const router = Router();
const productService = new ProductService();

// Get all products with details
router.get('/', async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get products by type
router.get('/type/:typeId', async (req, res) => {
  try {
    const typeId = parseInt(req.params.typeId);
    if (isNaN(typeId)) {
      return res.status(400).json({ error: 'Invalid type ID' });
    }

    const products = await productService.getProductsByType(typeId);
    res.json(products);
  } catch (error) {
    console.error('Error fetching products by type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product by ID with details
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const product = await productService.getProductById(id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new product
router.post('/', async (req, res) => {
  try {
    const data: CreateProductRequest = req.body;
    
    if (!data.name || !data.product_type_id) {
      return res.status(400).json({ error: 'Name and product_type_id are required' });
    }

    const product = await productService.createProduct(data);
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create variant for product
router.post('/:id/variants', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    if (isNaN(productId)) {
      return res.status(400).json({ error: 'Invalid product ID' });
    }

    const data: CreateVariantRequest = {
      ...req.body,
      product_id: productId
    };

    if (!data.sku || !data.price) {
      return res.status(400).json({ error: 'SKU and price are required' });
    }

    const variant = await productService.createVariant(data);
    res.status(201).json(variant);
  } catch (error) {
    console.error('Error creating variant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create add-on for product type
router.post('/add-ons', async (req, res) => {
  try {
    const data: CreateAddOnRequest = req.body;
    
    if (!data.name || !data.price || !data.product_type_id) {
      return res.status(400).json({ error: 'Name, price, and product_type_id are required' });
    }

    const addOn = await productService.createAddOn(data);
    res.status(201).json(addOn);
  } catch (error) {
    console.error('Error creating add-on:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const data: Partial<CreateProductRequest> = req.body;
    const product = await productService.updateProduct(id, data);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const deleted = await productService.deleteProduct(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 