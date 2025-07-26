import React from 'react';
import { XCircle } from 'lucide-react';

export default function WishlistItem({ item, onRemove }) {
  const { id, name, price, imageUrl } = item; // Destructure item properties

  return (
    <div className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      {/* Remove Button */}
      <button
        onClick={() => onRemove(id)}
        className="absolute top-3 right-3 p-1 bg-white rounded-full shadow-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300 z-10"
        aria-label={`Remove ${name} from wishlist`}
      >
        <XCircle className="w-6 h-6" />
      </button>

      {/* Item Image */}
      <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
        <img
          src={imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'} // Placeholder if no image
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Item Details */}
      <div className="p-4 flex flex-col items-start">
        <h3 className="text-lg font-semibold text-gray-800 mb-1 leading-tight">
          {name}
        </h3>
        <p className="text-xl font-bold text-green-700 mt-2">
          Rs. {price.toFixed(2)} {/* Format price to 2 decimal places */}
        </p>
        {/* You can add more details here if needed, e.g., product short description, category */}
        {/* <p className="text-sm text-gray-500 mt-2 line-clamp-2">{item.description}</p> */}
      </div>
    </div>
  );
}