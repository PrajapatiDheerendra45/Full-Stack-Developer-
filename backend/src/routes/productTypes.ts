import { Router } from 'express';
import { ProductTypeService } from '../services/productTypeService';
import { CreateProductTypeRequest } from '../types';

const router = Router();
const productTypeService = new ProductTypeService();

// Get all product types
router.get('/', async (req, res) => {
  try {
    const productTypes = await productTypeService.getAllProductTypes();
    res.json(productTypes);
  } catch (error) {
    console.error('Error fetching product types:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product type by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const productType = await productTypeService.getProductTypeById(id);
    if (!productType) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    res.json(productType);
  } catch (error) {
    console.error('Error fetching product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new product type
router.post('/', async (req, res) => {
  try {
    const data: CreateProductTypeRequest = req.body;
    
    if (!data.name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const productType = await productTypeService.createProductType(data);
    res.status(201).json(productType);
  } catch (error) {
    console.error('Error creating product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update product type
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const data: Partial<CreateProductTypeRequest> = req.body;
    const productType = await productTypeService.updateProductType(id, data);
    
    if (!productType) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    res.json(productType);
  } catch (error) {
    console.error('Error updating product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete product type
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const deleted = await productTypeService.deleteProductType(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product type not found' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router; 