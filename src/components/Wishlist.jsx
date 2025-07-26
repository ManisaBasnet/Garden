import React from 'react';
import { HeartCrack, XCircle } from 'lucide-react'; // Using XCircle for removal
import WishlistItem from './WishlistItem'; // Import the sub-component

export default function Wishlist({ wishlistItems, onRemoveFromWishlist }) {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-green-800 mb-8 md:mb-12">
        Your Wishlist
      </h2>

      {wishlistItems && wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <WishlistItem
              key={item.id} // Ensure each item has a unique ID
              item={item}
              onRemove={onRemoveFromWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-gray-50 rounded-lg shadow-inner">
          <HeartCrack className="w-16 h-16 text-gray-400 mb-6" />
          <p className="text-xl text-gray-600 font-semibold mb-3">
            Your wishlist is empty!
          </p>
          <p className="text-gray-500 text-center max-w-md">
            Looks like you haven't added any items to your wishlist yet. Start exploring our products and add your favorites!
          </p>
          <a
            href="/products" // Link to your products page
            className="mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300"
          >
            Explore Products
          </a>
        </div>
      )}
    </div>
  );
}