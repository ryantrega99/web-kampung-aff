import React, { useState } from 'react';
import { Product } from '../types';
import { Button } from '../components/Button';
import { Search, Filter, Sparkles, Link, Percent } from 'lucide-react';

interface MarketplaceProps {
  products: Product[];
  onOpenAI: (product: Product) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ products, onOpenAI }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Marketplace Produk</h1>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari produk..."
              className="pl-10 pr-4 py-2 border border-gray-200 bg-gray-50 rounded-full focus:ring-emerald-500 focus:border-emerald-500 w-full sm:w-64 transition-shadow focus:shadow-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          </div>
          
          <div className="flex overflow-x-auto pb-2 sm:pb-0 gap-2 hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all transform active:scale-95 ${
                  selectedCategory === cat 
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200' 
                    : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 hover:text-emerald-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative h-48 bg-gray-200 group">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-emerald-700 flex items-center shadow-sm">
                <Percent className="w-3 h-3 mr-1" /> Komisi {Math.round((product.commission / product.price) * 100)}%
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  {product.category}
                </span>
                <span className="text-xs text-gray-500 font-medium">{product.stats.sold} Terjual</span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1" title={product.name}>{product.name}</h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
              
              <div className="mt-auto pt-4 border-t border-gray-50">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Harga Jual</p>
                    <p className="text-lg font-bold text-gray-900">Rp {product.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-600 font-medium">Komisi Kamu</p>
                    <p className="text-lg font-bold text-emerald-600">Rp {product.commission.toLocaleString('id-ID')}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="sm" onClick={() => {}} className="w-full">
                    <Link className="w-4 h-4 mr-2" /> Ambil Link
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => onOpenAI(product)} className="w-full">
                    <Sparkles className="w-4 h-4 mr-2" /> Copywriting
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 text-lg font-medium">Tidak ada produk yang ditemukan.</p>
          <button onClick={() => {setSearchTerm(''); setSelectedCategory('All');}} className="text-emerald-500 font-bold mt-2 hover:underline">Reset Filter</button>
        </div>
      )}
    </div>
  );
};