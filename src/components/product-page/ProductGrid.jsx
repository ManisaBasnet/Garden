// src/components/product-page/ProductGrid.jsx
import React from 'react';
import ProductCard from './ProductCard'; // Import ProductCard

const ProductGrid = ({ products, onWishlist, wishlist }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onWishlist={onWishlist}
          wishlist={wishlist}
        />
      ))}
    </div>
  );
};

export default ProductGrid;