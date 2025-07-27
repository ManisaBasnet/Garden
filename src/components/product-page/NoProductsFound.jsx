// src/components/product-page/NoProductsFound.jsx
import React from 'react';
import { Search } from 'lucide-react';

const NoProductsFound = ({ onClearFilters }) => {
  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-3xl flex items-center justify-center">
        <Search className="w-12 h-12 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No products found
      </h3>
      <p className="text-gray-500 mb-6">
        Try adjusting your search or filter criteria
      </p>
      <button
        onClick={onClearFilters}
        className="bg-emerald-500 text-white px-6 py-3 rounded-2xl font-medium hover:bg-emerald-600 transition-colors"
      >
        Clear filters
      </button>
    </div>
  );
};

export default NoProductsFound;