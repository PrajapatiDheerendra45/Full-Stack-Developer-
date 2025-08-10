import axios from 'axios';
import { ProductType, ProductWithDetails } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productTypeAPI = {
  getAll: async (): Promise<ProductType[]> => {
    const response = await api.get('/product-types');
    return response.data;
  },

  getById: async (id: number): Promise<ProductType> => {
    const response = await api.get(`/product-types/${id}`);
    return response.data;
  },

  create: async (data: { name: string; description?: string }): Promise<ProductType> => {
    const response = await api.post('/product-types', data);
    return response.data;
  },

  update: async (id: number, data: { name?: string; description?: string }): Promise<ProductType> => {
    const response = await api.put(`/product-types/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/product-types/${id}`);
  },
};

export const productAPI = {
  getAll: async (): Promise<ProductWithDetails[]> => {
    const response = await api.get('/products');
    return response.data;
  },

  getById: async (id: number): Promise<ProductWithDetails> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getByType: async (typeId: number): Promise<ProductWithDetails[]> => {
    const response = await api.get(`/products/type/${typeId}`);
    return response.data;
  },

  create: async (data: { name: string; description: string; product_type_id: number; images?: string[] }): Promise<any> => {
    const response = await api.post('/products', data);
    return response.data;
  },

  createVariant: async (productId: number, data: { sku: string; size?: string; color?: string; price: number; stock: number }): Promise<any> => {
    const response = await api.post(`/products/${productId}/variants`, data);
    return response.data;
  },

  createAddOn: async (data: { name: string; description?: string; price: number; product_type_id: number }): Promise<any> => {
    const response = await api.post('/products/add-ons', data);
    return response.data;
  },

  update: async (id: number, data: { name?: string; description?: string; product_type_id?: number; images?: string[] }): Promise<any> => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

export const uploadAPI = {
  uploadImage: async (file: File): Promise<{ success: boolean; file: { url: string; filename: string } }> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  uploadImages: async (files: File[]): Promise<{ success: boolean; files: { url: string; filename: string }[] }> => {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('images', file);
    });

    const response = await api.post('/upload/images', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteImage: async (filename: string): Promise<{ success: boolean }> => {
    const response = await api.delete(`/upload/image/${filename}`);
    return response.data;
  },
};

export default api; 