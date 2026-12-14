export interface Product {
  slug: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  category: string;
  subcategory?: string;
  rating: number;
  reviews: number;
  description: string;
  specs: string[];
  isNew?: boolean;
  discount?: number;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count?: number;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  heightClass?: string;
}
