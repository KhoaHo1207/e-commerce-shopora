export interface Product {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  title: string;
  description: string;
  price: number;
  available: number;
  discount: number;
  category: string;
  thumbnail: string;
  isArchived: string | null;
  images: string | null;
  sizes: string | null;
  colors: string;
}

export interface Cart {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  description: string;
  price: number;
  available: number;
  discount: number;
  category: string;
  thumbnail: string;
  isArchived: string | null;
  images: string | null;
  sizes: string | null;
  colors: string;
  qty: number;
}

export interface Order {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  totalPrice: number;
  orderedItems: string;
  status: string;
}

export interface User {
  id: string;
  name: string;
  email: string | null;
  emailVerified: boolean;
  image: string | null;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}
