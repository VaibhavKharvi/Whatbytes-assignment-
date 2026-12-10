export type ProductCategory = "Electronics" | "Clothing" | "Home";

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  category: ProductCategory;
  brand: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  featured?: boolean;
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
