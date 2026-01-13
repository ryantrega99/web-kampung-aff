import { Product, SaleStat, User, Course } from '../types';

export const mockUser: User = {
  id: 'u1',
  name: 'Budi Santoso',
  email: 'budi@kampung.id',
  avatar: 'https://picsum.photos/100/100',
  balance: 1250000,
  role: 'affiliate',
};

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Madu Hutan Sumbawa Asli',
    description: 'Madu murni 100% dari hutan liar Sumbawa. Berkhasiat meningkatkan imun tubuh dan stamina pria dewasa.',
    price: 150000,
    commission: 45000,
    category: 'Kesehatan',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    stats: { sold: 1204, conversionRate: '3.4%' }
  },
  {
    id: 'p2',
    name: 'Ring Light Studio 26cm',
    description: 'Pencahayaan wajib untuk bikin konten TikTok atau Shopee Video. Sudah termasuk tripod 2 meter.',
    price: 120000,
    commission: 25000,
    category: 'Elektronik',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    stats: { sold: 8500, conversionRate: '5.2%' }
  },
  {
    id: 'p3',
    name: 'Hijab Instan Premium Voal',
    description: 'Hijab anti-letoy, bahan adem, mudah dibentuk. Cocok untuk daily wear maupun kondangan.',
    price: 75000,
    commission: 15000,
    category: 'Fashion',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    stats: { sold: 340, conversionRate: '2.8%' }
  },
  {
    id: 'p4',
    name: 'Skincare Glowing Kit',
    description: 'Paket lengkap pencerah wajah. Sudah BPOM. Terdiri dari Toner, Serum, Day Cream, Night Cream.',
    price: 350000,
    commission: 70000,
    category: 'Kecantikan',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    stats: { sold: 2100, conversionRate: '4.1%' }
  },
  {
    id: 'p5',
    name: 'Mic Wireless Lavalier Clip-on',
    description: 'Suara jernih tanpa noise saat live streaming atau bikin konten video review produk.',
    price: 185000,
    commission: 30000,
    category: 'Elektronik',
    imageUrl: 'https://picsum.photos/400/300?random=5',
    stats: { sold: 5600, conversionRate: '6.7%' }
  },
  {
    id: 'p6',
    name: 'Sepatu Sneakers Lokal Keren',
    description: 'Desain trendy, bahan kanvas premium, sol karet anti licin. Support brand lokal!',
    price: 220000,
    commission: 40000,
    category: 'Fashion',
    imageUrl: 'https://picsum.photos/400/300?random=6',
    stats: { sold: 890, conversionRate: '1.9%' }
  }
];

export const mockCourses: Course[] = [
  {
    id: 'c1',
    title: 'Jago TikTok Affiliate Tanpa Joget',
    description: 'Strategi membuat konten Keranjang Kuning yang FYP dan konversi tinggi tanpa harus joget-joget depan kamera.',
    thumbnail: 'https://picsum.photos/400/225?random=10',
    type: 'free',
    price: 0,
    duration: '20 Menit',
    level: 'Pemula',
    mentor: 'Suhu TikTok'
  },
  {
    id: 'c2',
    title: 'Rahasia Komisi Shopee Video',
    description: 'Cara ternak akun Shopee Video agar dapat komisi racun Shopee tiap hari cuma modal re-upload legal.',
    thumbnail: 'https://picsum.photos/400/225?random=11',
    type: 'free',
    price: 0,
    duration: '30 Menit',
    level: 'Pemula',
    mentor: 'Mastah Shopee'
  },
  {
    id: 'c3',
    title: 'Live Streaming Omset Jutaan',
    description: 'Teknik live streaming di TikTok & Shopee untuk jualan produk afiliasi. Bisa tanpa menampilkan wajah!',
    thumbnail: 'https://picsum.photos/400/225?random=12',
    type: 'paid',
    price: 350000,
    duration: '3 Jam',
    level: 'Mahir',
    mentor: 'Ko Hendra'
  },
  {
    id: 'c4',
    title: 'Bangun Kolam Uang di Telegram',
    description: 'Cara menyebar link Shopee Affiliate di channel Telegram agar diklik ribuan orang tanpa dianggap spam.',
    thumbnail: 'https://picsum.photos/400/225?random=13',
    type: 'paid',
    price: 150000,
    duration: '1.5 Jam',
    level: 'Menengah',
    mentor: 'Teh Sari'
  },
  {
    id: 'c5',
    title: 'Edit Video Review via CapCut',
    description: 'Tutorial edit video review produk yang estetik dan menjual hanya menggunakan HP dalam 5 menit.',
    thumbnail: 'https://picsum.photos/400/225?random=14',
    type: 'free',
    price: 0,
    duration: '45 Menit',
    level: 'Pemula',
    mentor: 'Kang Edit'
  },
  {
    id: 'c6',
    title: 'Algoritma FYP TikTok 2025',
    description: 'Membedah jam posting, hashtag, dan sound viral yang bikin konten afiliasimu meledak view-nya.',
    thumbnail: 'https://picsum.photos/400/225?random=15',
    type: 'paid',
    price: 250000,
    duration: '2 Jam',
    level: 'Menengah',
    mentor: 'Dewa Algoritma'
  }
];

export const mockStats: SaleStat[] = [
  { date: 'Sen', amount: 450000, commissions: 120000 },
  { date: 'Sel', amount: 600000, commissions: 180000 },
  { date: 'Rab', amount: 300000, commissions: 85000 },
  { date: 'Kam', amount: 900000, commissions: 250000 },
  { date: 'Jum', amount: 1200000, commissions: 350000 },
  { date: 'Sab', amount: 800000, commissions: 210000 },
  { date: 'Min', amount: 1500000, commissions: 450000 },
];

// Helper to simulate API delay
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));