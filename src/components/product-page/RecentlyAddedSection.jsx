// src/components/product-page/RecentlyAddedSection.jsx
import React, { useState } from 'react';
import ProductGrid from './ProductGrid';

const RecentlyAddedSection = ({ allProducts, onWishlist, wishlist }) => {
  const [showMoreRecent, setShowMoreRecent] = useState(false);

  // Dynamic rendering for recently added products
  const recentProductIds = showMoreRecent
    ? [1, 24, 5, 23, 22, 20, 19, 18, 16, 17, 2, 3] // Added more for demo
    : [1, 24, 5, 23, 22, 6, 9, 20];

  const productsToDisplay = allProducts.filter((p) => recentProductIds.includes(p.id));

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Recently Added</h2>
        <button
          onClick={() => setShowMoreRecent(!showMoreRecent)}
          className="text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:underline transition-colors cursor-pointer"
        >
          {showMoreRecent ? "View Less ←" : "View All →"}
        </button>
      </div>
      <ProductGrid products={productsToDisplay} onWishlist={onWishlist} wishlist={wishlist} />
    </div>
  );
};

export default RecentlyAddedSection;