// src/components/product-page/ProductCard.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingCart } from 'lucide-react'; // Import icons used in card

const ProductCard = ({ product, onWishlist, wishlist }) => {
  const navigate = useNavigate();

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const handleAddToCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-emerald-200 transform hover:-translate-y-2">
      {discount && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          -{discount}%
        </div>
      )}
      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onWishlist(product.id); }} // Stop propagation for wishlist
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all duration-300 group/heart"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart
          className={`w-5 h-5 transition-all duration-300 ${
            isWishlisted
              ? "fill-red-500 text-red-500 scale-110"
              : "text-gray-400 group-hover/heart:text-red-500 group-hover/heart:scale-110"
          }`}
        />
      </button>

      {/* Link wraps the entire product card content for product details */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-t-3xl">
          <img
            src={product.image}
            alt={product.name}
            className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-6 pb-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-pulse" />
              <span className="text-sm font-medium text-gray-700">
                {product.rating}
              </span>
            </div>
            <span className="text-sm text-gray-400">
              ({product.reviews} reviews)
            </span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-emerald-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
            {product.desc}
          </p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-emerald-600">
              Rs. {product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <span className="text-lg text-gray-400 line-through">
                Rs. {product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </Link>
      {/* Add to Cart button is outside the main Link as it has its own specific action */}
      <div className="px-6 pb-6">
        <button
          onClick={handleAddToCartClick}
          className={`w-full py-3 px-4 rounded-2xl font-semibold text-sm transition-all duration-300
            bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer
          `}
        >
          View Details to Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;