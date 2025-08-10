export interface ProductType {
  id: number;
  name: string;
  description?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  product_type_id: number;
  images: string[];
  created_at: Date;
  updated_at: Date;
  product_type?: ProductType;
  variants?: Variant[];
  add_ons?: AddOn[];
}

export interface Variant {
  id: number;
  product_id: number;
  sku: string;
  size?: string;
  color?: string;
  price: number;
  stock: number;
  created_at: Date;
  updated_at: Date;
}

export interface AddOn {
  id: number;
  name: string;
  description?: string;
  price: number;
  product_type_id: number;
  created_at: Date;
  updated_at: Date;
}

export interface CreateProductTypeRequest {
  name: string;
  description?: string;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  product_type_id: number;
  images?: string[];
}

export interface CreateVariantRequest {
  product_id: number;
  sku: string;
  size?: string;
  color?: string;
  price: number;
  stock: number;
}

export interface CreateAddOnRequest {
  name: string;
  description?: string;
  price: number;
  product_type_id: number;
}

export interface ProductWithDetails extends Product {
  variants: Variant[];
  add_ons: AddOn[];
} 