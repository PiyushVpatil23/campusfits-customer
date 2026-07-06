export type ProductCategory = 'All' | 'Tees' | 'Sneakers' | 'Cargos' | 'Accessories' | 'Outerwear';

export interface StoreOffer {
  platform: string;
  price: number;
  rating: number;
  isBest: boolean;
  link: string;
}

export interface ProductSpecs {
  [key: string]: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  specs: ProductSpecs;
  offers: StoreOffer[];
  isTrending?: boolean;
  isCampusEssential?: boolean;
  isOversized?: boolean;
  isEditorsPick?: boolean;
}

export interface ProductFilter {
  category: ProductCategory;
  brand: string;
  searchQuery: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price-low-high' | 'price-high-low' | 'discount' | 'rating';
}
