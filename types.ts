export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  commission: number;
  category: string;
  imageUrl: string;
  stats: {
    sold: number;
    conversionRate: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  balance: number;
  role: 'affiliate' | 'vendor';
}

export interface SaleStat {
  date: string;
  amount: number;
  commissions: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  type: 'free' | 'paid';
  price: number;
  duration: string;
  level: 'Pemula' | 'Menengah' | 'Mahir';
  mentor: string;
}

export enum PageView {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  MARKETPLACE = 'MARKETPLACE',
  LEARNING = 'LEARNING',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
}

export interface CopywritingRequest {
  productName: string;
  productDescription: string;
  platform: 'tiktok' | 'instagram' | 'whatsapp' | 'facebook';
  tone: 'professional' | 'humorous' | 'persuasive' | 'casual';
}