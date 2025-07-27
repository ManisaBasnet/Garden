// src/components/home-page/ProductShowcaseCard.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

const ProductShowcaseCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
      <Link to={product.link || "#"} className="block"> {/* Link to product details or general products page */}
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-cover"
        />
        <div className="p-6 text-left">
          <h3 className="text-xl font-semibold text-green-800 mb-1 hover:text-green-600 transition-colors">
            {product.title}
          </h3>
          <p className="text-gray-600 text-sm mb-3">{product.desc}</p>
          <div className="flex items-center justify-between">
            <span className="text-green-600 font-bold text-lg">{product.price}</span>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
              Add to Cart
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductShowcaseCard;