// src/components/product-page/TopProductsSection.jsx
import React, { useState } from 'react';
import ProductGrid from './ProductGrid';

const TopProductsSection = ({ allProducts = [], onWishlist, wishlist }) => {
  const [showMoreTop, setShowMoreTop] = useState(false);

  // Dynamic rendering for top products
  const topProductIds = showMoreTop
    ? [1, 2, 17, 15, 5, 3, 10, 12, 11]
    : [1, 2, 4, 17, 15]; // Initial demo with fewer products

  // Filter top products to display
  const productsToDisplay = allProducts.filter((p) => topProductIds.includes(p.id));

  return (
    <div className="w-full flex justify-center px-4 mb-16">
      <div className="w-full max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center sm:text-left">Top Products</h2>
          <button
            onClick={() => setShowMoreTop(!showMoreTop)}
            className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors cursor-pointer"
          >
            {showMoreTop ? 'View Less ←' : 'View All →'}
          </button>
        </div>

        <ProductGrid
          products={productsToDisplay}
          onWishlist={onWishlist}
          wishlist={wishlist}
        />
      </div>
    </div>
  );
};

export default TopProductsSection;
