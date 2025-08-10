export interface ProductType {
  id: number;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Variant {
  id: number;
  product_id: number;
  sku: string;
  size?: string;
  color?: string;
  price: number;
  stock: number;
  created_at: string;
  updated_at: string;
}

export interface AddOn {
  id: number;
  name: string;
  description?: string;
  price: number;
  product_type_id: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  product_type_id: number;
  images: string[];
  created_at: string;
  updated_at: string;
  product_type?: ProductType;
  variants?: Variant[];
  add_ons?: AddOn[];
}

export interface ProductWithDetails extends Product {
  variants: Variant[];
  add_ons: AddOn[];
}

export interface SelectedVariant {
  variant: Variant;
  quantity: number;
}

export interface SelectedAddOn {
  addOn: AddOn;
  selected: boolean;
} 