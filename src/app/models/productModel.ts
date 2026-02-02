export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: 'T-Shirt' | 'Shorts' | 'Shoes' | 'Jacket' | 'Accessories';
  sportType: 'Running' | 'Football' | 'Basketball' | 'Yoga' | 'Gym';
  sizes: string[];
  colors: string[];
  images: string[];
  stock: number;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isFeatured?: boolean;
  createdAt: Date;
}

export interface ProductFilter {
  category?: string;
  sportType?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: string;
  color?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'popular';
}
