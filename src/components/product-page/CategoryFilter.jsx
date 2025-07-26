// src/components/product-page/CategoryFilter.jsx
import React from 'react';
import { Filter } from 'lucide-react';
import { categories } from './constants'; // Import from constants

const CategoryFilter = ({ selectedCategory, setSelectedCategory, allProducts, filteredProductsCount }) => {
  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Shop by Category
        </h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Filter className="w-4 h-4" />
          <span>{filteredProductsCount} products</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
              selectedCategory === category
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-200"
                : "bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-200 hover:border-emerald-200"
            }`}
          >
            {category}
            {category !== "All" && (
              <span className="ml-2 text-xs opacity-70">
                ({allProducts.filter((p) => p.category === category).length})
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;