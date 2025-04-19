export interface Book {
  id: string | number;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  coverImage: string;
} 