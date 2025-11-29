export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  badge?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
