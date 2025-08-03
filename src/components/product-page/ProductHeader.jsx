// src/components/product-page/ProductHeader.jsx
import React from 'react';
import { Search } from 'lucide-react';

const ProductHeader = ({ searchTerm, setSearchTerm }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Search Input */}
        <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search plants, seeds, vases..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-4 transition-all duration-300 bg-gray-50 focus:bg-white"
                onFocus={(e) => {
                  e.target.style.borderColor = '#45a837';
                  e.target.style.boxShadow = `0 0 0 4px rgba(69, 168, 55, 0.1)`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>
          
        {/* You can add cart/wishlist icons here if they belong to the header */}
      </div>
      
    </header>
    
  );
};

export default ProductHeader;