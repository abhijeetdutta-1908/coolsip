export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  colors: string[];
  capacity: string[];
  features: string[];
  badge?: string;
  rating?: number;
  reviews?: number;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  color: string;
  capacity: string;
}
